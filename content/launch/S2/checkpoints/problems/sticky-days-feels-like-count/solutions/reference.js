const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function feels(t, h) {
  return h > 60 ? t + Math.floor((h - 60) / 4) : t;
}

function hotDays(t, h, limit) {
  let days = 0;
  for (let i = 0; i < t.length; i++) {
    if (feels(t[i], h[i]) >= limit) days++;
  }
  return days;
}

const [n, limit] = data;
console.log(hotDays(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), limit));
