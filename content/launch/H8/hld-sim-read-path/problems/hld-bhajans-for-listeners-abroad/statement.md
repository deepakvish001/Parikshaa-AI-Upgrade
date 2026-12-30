**Design the delivery of a bhajan archive: return how much of each region's traffic goes through a CDN, and how many servers to rent at home.** Write `plan(need)`. It returns `{"near_cdn": a, "far_cdn": b, "servers": s}`, or `None` when no design holds every need.

All recordings lie on your own servers in India, the **origin**. `need["near"]` describes the listeners in India and `need["far"]` those abroad: `rps` requests a second, `origin_ms` for the way to the origin, `edge_ms` for the way to the CDN's nearest machine (the **edge**), and `cdn_price`, the CDN's monthly price for 1000 requests a second. The other numbers stand in `need` itself. The simulator works like this:

- **Shares.** The part `near_cdn / 10` of the near listeners' requests goes through the CDN; the others go straight to the origin. `far_cdn` is the same for far listeners.
- **Edge.** Of the requests through the CDN, `hit_percent` percent are answered at the edge. **The others go on to the origin.**
- **Origin.** `busy` = requests a second that reach the origin, from both regions, `/ (servers * server_rps)`. The origin needs `wait = serve_ms / (1 - busy)` ms for a request.
- **Time of a request.** Answered at the edge: `edge_ms`. Straight to the origin: `origin_ms + wait`. Through the CDN and on to the origin: `edge_ms + origin_ms + wait`.
- **Bill** for a month `= servers * server_price +` the CDN cost of both regions. The CDN cost of a region is its requests a second through the CDN `* cdn_price / 1000`.

A design holds when all four are true:

- `origin`: `busy` is at most 70%;
- `near_time`: the mean time over all requests of near listeners is at most `near_limit_ms`;
- `far_time`: the mean time over all requests of far listeners is at most `far_limit_ms`;
- `cost`: the bill is at most `budget`.

When `busy` is 1 or more, both times fail. Nothing is rounded. Ranges: both shares 0 to 10, `servers` 1 to 200, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `near` and `far` are each a `Region`, so you read `need.near.rps`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need`, `need.near` and `need.far` are objects. Return `{ near_cdn, far_cdn, servers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `far_cdn` and `near_cdn` are `farCdn` and `nearCdn`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
