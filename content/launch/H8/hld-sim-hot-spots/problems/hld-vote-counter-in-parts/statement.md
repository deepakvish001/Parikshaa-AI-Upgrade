**Design the vote counter of a TV talent show: return into how many parts to split it, how many readers sum the parts, how long an app server holds votes back, and how often the total is made again.** Write `plan(need)`. It returns `{"parts": p, "readers": r, "hold_ms": h, "refresh_ms": f}`, or `None` when no design holds every need.

All votes of the final minute go to one singer: `votes` a second, shared equally by `servers` app servers. The simulator works like this, with exact fractions:

- **Writes.** With `h` = 0 every vote is one write. Otherwise each server adds its votes up in memory and writes one sum every `h` ms, even when no vote came. So there are `servers * 1000 / h` writes a second in all. The `p` parts share the writes equally. One write keeps its part busy for `write_ms`.
- **Reads.** Every `f` ms, a round reads each part once. That keeps each part busy for `read_ms` a round, so `1000 / f * read_ms` ms a second. Rounds may overlap.
- **Round time.** The parts are shared by the `r` readers, who work side by side. Each reads its parts one after another, so a round takes `ceil(p / r) * read_ms`.
- **Age.** The total on the screen can be up to `h + f +` round time ms old.

A design holds when all four are true:

- `busy`: writes and reads together keep a part busy for at most 700 ms in each second;
- `age`: the age is at most `max_age_ms`;
- `loss`: a server that crashes loses the votes it holds, `votes * h / (1000 * servers)`; that is at most `max_loss`;
- `cost`: `p * part_price + r * reader_price` is at most `budget`.

Ranges: `parts` 1 to 100, `readers` 1 to 20, `hold_ms` 0 to 5000, `refresh_ms` 100 to 10000. `hold_ms` and `refresh_ms` are multiples of 100. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.write_ms`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ parts, readers, hold_ms, refresh_ms }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `hold_ms` and `refresh_ms` are `holdMs` and `refreshMs`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
