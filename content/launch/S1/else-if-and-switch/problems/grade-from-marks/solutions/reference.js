const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
let grade;
if (m >= 90) {
    grade = "A";
} else if (m >= 75) {
    grade = "B";
} else if (m >= 60) {
    grade = "C";
} else if (m >= 33) {
    grade = "D";
} else {
    grade = "F";
}
console.log(grade);
