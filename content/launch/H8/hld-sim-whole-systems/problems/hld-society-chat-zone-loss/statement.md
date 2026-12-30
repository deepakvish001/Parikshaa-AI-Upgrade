**Design a chat service for housing societies that lives through the loss of a zone at its peak.** Write `plan(need)`. It returns `{"zones": z, "kind": i, "servers": s, "stores": n, "copies": c}`, or `None` when no design holds every need.

- Each of the `z` zones has `s` connection servers and `n` store machines.
- All servers are of one kind: `kinds[i]` is `[people, joins, price]`. One such server keeps up to `people` people connected and lets `joins` people connect each second.
- Each message is stored `c` times, each copy in another zone.

At the peak, `online` people are connected, spread equally over the zones, and **one zone dies**. From then on `z - 1` zones work:

- The people of the dead zone, `online / z`, all connect again. Together the servers left let in `S = (z - 1) * s * joins` people each second.
- `messages` new messages a second still come. Each is written to `min(c, z - 1)` machines.
- Each person who connects again reads old messages: `history` reads. So the stores get `messages * min(c, z - 1) + S * history` requests a second, shared equally by the `(z - 1) * n` machines left. One machine can take `store_ops` a second.

Nothing is rounded. A design holds when all five are true:

- `room`: the servers left can keep all `online` people connected;
- `back`: `online / z` is at most `S * back_s`;
- `store`: a store machine takes at most 80% of `store_ops`;
- `safe`: `c` is at most `z`, and at least `safe` copies of every message are left, that is, `c - 1` is at least `safe`;
- `cost`: `z * (zone_price + s * price + n * store_price) + c * copy_price` is at most `budget`, with the `price` of the chosen kind.

Ranges: `zones` 2 to 5, `kind` 0 to 2, `servers` 1 to 100, `stores` 1 to 100, `copies` 1 to 5, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`, which stand below your function.

**In Java, C++ and JavaScript.**

- Java: `need` is an object with the same names, such as `need.store_ops`. `kinds` has rows of three numbers. Return a `Design`, or `null` when no design holds. `simulate` and `report` belong to `Simulator`.
- C++: `need` is the same object, and each row of `kinds` is a `Kind` with `people`, `joins`, `price`. Return a `Design` or `nullopt`.
- JavaScript: `need` is an object. Return `{ zones, kind, servers, stores, copies }` or `null`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
