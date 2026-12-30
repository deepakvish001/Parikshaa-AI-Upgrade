**Choose how many servers a toll plaza runs and how its lanes check their health.** Write `plan(need)`. It returns `{"servers": n, "interval_s": i, "timeout_s": t, "threshold": h}`, or `None` when no design holds every need.

The plaza sends `rate` requests a second, shared equally by the servers. Each of the `lanes` lanes checks each server by itself, every `i` seconds. A check without an answer after `t` seconds is a miss. After `h` misses in a row the lane stops using the server.

- **A server dies.** In the worst case it dies just after a good check. The first miss starts `i` seconds later, the last after `i * h` seconds, and it is known `t` seconds after that. So `notice = i * h + t`, also when `t` is more than `i`. Until then the dead server still gets its share, and these requests are lost.
- **A healthy server misses too.** `misses` is a list of `[seconds, per_thousand]`: with a timeout of `t`, take the last row whose `seconds` is at most `t`. Its `per_thousand` says how many of 1000 checks a healthy server misses. Let `x = per_thousand / 1000`.
- **Checks are work.** Each server gets `lanes / i` checks a second, and a check is as much work as a request.

A design holds when all four are true:

- `lost`: `rate / n * notice` is at most `lost_limit`;
- `alarms`: the false alarms a day, counted as `n * lanes * 86400 / i * x^h`, are at most `alarms_a_day`;
- `load`: with one server dead and out of use, each other one gets `rate / (n - 1) + lanes / i` a second. This is at most 70% of `server_rps`;
- `cost`: `n * (server_price + check_price * lanes / i)` is at most `budget`.

All values are exact fractions; nothing is rounded. Ranges, whole numbers: `servers` 2 to 200, `interval_s` 1 to 30, `timeout_s` 1 to 10, `threshold` 1 to 8. **Any design that holds is right.** Trying every design is too slow. You may call the simulator below your function: `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `misses` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ servers, interval_s, timeout_s, threshold }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `interval_s` and `timeout_s` are `intervalS` and `timeoutS`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
