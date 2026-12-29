// The gateway in front of our server. Who has no answer after 300 ms gets a 504 (at the lab: after 30 seconds).
export function gateway(req, res, next) {
  const timer = setTimeout(() => {
    res.status(504).json({ error: "Gateway timeout" });
    // Whatever our server says after this reaches nobody.
    res.status = res.location = res.set = res.send = res.json = res.end = () => res;
  }, 300);
  res.on("finish", () => clearTimeout(timer));
  next();
}
