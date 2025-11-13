import path from "node:path";

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const templatesPath = path.resolve(__dirname, "plop-templates");

export default function (plop, config) {
  const packageName = config && config.package;
  const packagePath = packageName ? packageName.replace(/\./g, "/") + "/" : "";
  plop.setGenerator("controller", {
    description: "Spring Boot Rest Controller",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Controller name",
      },
    ],
    actions: [
      {
        type: "add",
        path: `src/main/java/${packagePath}controller/{{pascalCase name}}Controller.java`,
        templateFile: `${templatesPath}/controller.hbs`,
        data: {
            packageName
        },
      },
    ],
  });
};