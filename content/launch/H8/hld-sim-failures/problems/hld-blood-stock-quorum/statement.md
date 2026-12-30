**Choose where a blood bank keeps the copies of its stock ledger, and how many copies a write and a read must reach.** Write `plan(need)`. It returns `{"a": .., "b": .., "c": .., "d": .., "e": .., "f": .., "write": w, "read": r}`: the copies in each of six sites and the two quorums. It returns `None` when no design holds every need.

Let `copies` be all copies together. A write is sent to every copy and is done when the `w` quickest have answered. A read is sent to only `r` copies, and all copies share this work equally. The program knows:

- `price` and `ms`: for each site, the price of a copy there and the time in which it answers;
- `failures`: a list; each entry names the sites that go down together, with all their copies. Only one entry happens at a time;
- `reads` and `writes` a second.

A design holds when all five are true:

- `fresh`: `w + r > copies` and `2 * w > copies`. So a read always meets the last write, and two writes always meet each other;
- `live`: with all sites up, and in each entry of `failures`, the copies alive are not fewer than `w`, and not fewer than `r`;
- `load`: with all sites up, a copy gets `reads * r / copies + writes` requests a second. This is at most `copy_rps`;
- `write_ms`: with all sites up, sort the `ms` of all copies, rising (two copies in a site count twice). The `w`-th is at most `limit_ms`;
- `cost`: the price of all copies is at most `budget`.

Nothing is rounded. If `w` is more than `copies`, `live` and `write_ms` fail; with no copies, `load` fails too.

Each site holds 0 to 2 copies; `w` and `r` are 1 to 12, all whole numbers. **Any design that holds is right.** Trying every design is too slow. You may call the simulator below your function: `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names. `price` and `ms` are six numbers, for the sites `a` to `f` in order. Each entry of `failures` has site numbers, `0` for `a` to `5` for `f`.
- Java and C++: return a `Design`: the six copies in the same order, then `write` and `read`. Return `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ a, b, c, d, e, f, write, read }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
