const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");

let total = 0;
function shoot(seconds) {
    if (seconds > this.left) return -1;
    this.left -= seconds;
    total += 1;
    this.takes = total;
    return this.takes;
}

function report() {
    return this.name + " " + this.takes + " " + this.left;
}

const [n, q] = lines[0].split(" ").map(Number);
const cameras = [];
for (let i = 1; i <= n; i++) {
    const [name, left] = lines[i].split(" ");
    cameras.push({ name: name, takes: 0, left: Number(left), shoot: shoot, report: report });
}
const out = [];
for (let i = n + 1; i <= n + q; i++) {
    const p = lines[i].split(" ");
    const camera = cameras[Number(p[1]) - 1];
    if (p[0] === "1") out.push(camera.shoot(Number(p[2])));
    else if (p[0] === "2") out.push(camera.report());
    else {
        cameras.push({ ...camera, name: p[2] });
        out.push(cameras.length);
    }
}
console.log(out.join("\n"));
