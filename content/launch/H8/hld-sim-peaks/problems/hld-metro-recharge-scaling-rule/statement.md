**Choose the scaling rule of a metro smart-card recharge site: when to add servers, when to remove them, and how many at a time.** Write `rule(need)`. It returns `{"up": u, "down": d, "step": k}`, or `None` when no rule holds every need.

`need` is a dict with `load`, a list of the requests a second in each 10-minute slot of the day. The site begins slot 0 with `start` servers. One server can take `server_rps` requests a second.

In each slot these steps happen, in this order:

1. The `n` servers of this slot take `load[i]`. `busy` is `load[i]` in percent of `n * server_rps`, exact, not rounded. It may be above 100.
2. The slot is paid: `n * price`.
3. The rule sets the servers of the **next** slot. If `busy` is more than `up`, there will be `n + step`, but never more than `most`. Otherwise, if `busy` is less than `down`, there will be `n - step`, but never fewer than `least`. Otherwise `n` stays. After the last slot the rule does nothing.

A **turn** is a change of `n` that goes the other way than the change before it: an add after a remove, or a remove after an add. The first change is no turn. If the rule leaves `n` as it was, that is no change.

A rule holds when all three are true:

- `overload`: `busy` is at most 100 in every slot;
- `turns`: the day has at most `max_turns` turns;
- `cost`: all slots together cost at most `budget`.

Ranges: `up` is a multiple of 5 from 5 to 100, `down` a multiple of 5 from 0 to 95, `step` a whole number from 1 to 10. `down` may even be above `up`. That is only 4000 rules, so trying them all is fine; the lesson is what makes a rule flap. **Any rule that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. Return the rule as a `Design`, or `null` (Java) or `nullopt` (C++) when no rule holds.
- JavaScript: `need` is an object. Return `{ up, down, step }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
