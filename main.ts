import * as fs from "fs";

const line =
  "Sorry I'm late — my houseplant filed a formal complaint about my watering schedule, and HR takes those complaints very seriously now.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
