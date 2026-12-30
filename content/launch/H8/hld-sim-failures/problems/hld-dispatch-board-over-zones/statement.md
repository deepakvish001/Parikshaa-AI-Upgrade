**Spread the servers of an ambulance dispatch board over three zones so that the board survives the loss of any one zone.** Write `plan(need)`. It returns `{"a": x, "b": y, "c": z}`, the number of servers in each zone, or `None` when no design holds every need.

At the peak the board gets `calls` requests a second. One server can take `server_rps` requests a second. All servers that are alive share the requests equally, whatever their zone. So with `n` servers alive, each is `busy = calls / (n * server_rps)`.

For each zone, `price` gives the price of a server there, and `ms` the time in which a server there answers.

A design holds when all four are true:

- `normal`: with all zones up, `busy` is at most 50%;
- `zone_lost`: when all servers of a zone are gone, `busy` of the others is at most 85%. This must be true for each of the three zones in turn. If no server is left, it fails. A zone without servers can be lost too, and then nothing changes;
- `answer_ms`: with all zones up, the mean of `ms` over all servers is at most `limit_ms`. A zone with more servers counts more;
- `cost`: the price of all servers, plus `zone_fee` once for each zone that has at least one server, is at most `budget`.

Work with exact fractions: nothing is rounded. With no servers at all, the first three needs fail.

Each of `a`, `b` and `c` is a whole number from 0 to 40. **Any design that holds is right.** Trying every design is too slow. You may call the simulator below your function: `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `price` and `ms` are three numbers each, for the zones `a`, `b` and `c` in order.
- Java and C++: return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ a, b, c }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
