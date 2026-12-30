**Design the sender of a hospital lab: return how many workers send only urgent reports, how many send both kinds, and into what pieces a bulk bundle is cut.** Write `plan(need)`. It returns `{"urgent_only": u, "shared": s, "piece": p}`, or `None` when no design holds every need.

`need` is a dict. `arrivals[m]` is `[urgent, bundles]`, what comes in minute `m`, from minute `0`. An urgent report takes 1 minute to send. A bundle takes `bulk_work` minutes to send. It is cut into pieces of `p` minutes; the last piece has what is left, and with `p` at or above `bulk_work` the bundle is one piece. Each piece also takes `open_time` minutes first, to open the connection. In each minute these steps happen in this order:

1. **Free.** A worker who took a job of `L` minutes in minute `x` is free again in minute `x + L`. **A started job is never interrupted.**
2. **Arrive.** Urgent reports join the urgent queue. All pieces of the new bundles join the bulk queue, bundle after bundle.
3. **Take.** Every free worker takes at most one job. First the urgent-only workers take the oldest urgent reports. Then the shared ones take the urgent reports still waiting. Shared workers still free take the oldest pieces.

After the last row nothing new comes, and the minutes go on until all is sent. A job that came in minute `a` and was taken in minute `x` is done after `x + L - a` minutes. For an urgent report `L` is 1, for a piece `open_time` plus its length.

A design holds when all three are true:

- `urgent`: every urgent report is done after at most `urgent_limit` minutes;
- `bulk`: every piece is done after at most `bulk_limit` minutes;
- `cost`: `u * urgent_price + s * shared_price` is at most `budget`.

Ranges: `urgent_only` 0 to 30, `shared` 1 to 30, `piece` 1 to 30, whole numbers. **Any design that holds is right.** The program has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.bulk_work`. `arrivals` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ urgent_only, shared, piece }` or `null`.
- In Java, `urgent_only` of the design is `urgentOnly`, and `simulate` and `report` belong to `Simulator`.
