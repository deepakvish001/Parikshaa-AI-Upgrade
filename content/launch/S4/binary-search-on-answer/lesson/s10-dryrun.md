Let us run a search on the answer by hand. A road to a Kochi suburb is 45 km long, with charging points at km `0 6 15 19 28 34 45`. You may stop to charge at most 2 times. **What is the smallest battery range R?**

The gaps are 6, 9, 4, 9, 6 and 11, so `lo = 11`: with less, the last leg is impossible. `hi = 45`, the whole road, which needs no stop at all. Each probe runs the greedy check: drive on, and charge at the last point before the battery runs out.

| lo | hi | mid | stops at | stops | ok? | move |
|---|---|---|---|---|---|---|
| 11 | 45 | 28 | 28 | 1 | yes | ans = 28, hi = 27 |
| 11 | 27 | 19 | 19, 34 | 2 | yes | ans = 19, hi = 18 |
| 11 | 18 | 14 | 6, 19, 28, 34 | 4 | no | lo = 15 |
| 15 | 18 | 16 | 15, 28, 34 | 3 | no | lo = 17 |
| 17 | 18 | 17 | 15, 28 | 2 | yes | ans = 17, hi = 16 |

The search ends with `lo = 17`, `hi = 16` and `ans = 17`. Look at 3 things in the table.

- **The check changes the plan, not only the count.** With R = 19 the stops are at 19 and 34; with R = 17 they move to 15 and 28. The search never needs the plan, only "at most 2?".
- **5 probes for 35 possible answers.** A scan from 11 upward would run the check 7 times here, but on a road of 10^9 km it would run it up to 10^9 times. The search needs about 30.
- **Nobody tried R = 18.** We know it works without a check: 17 works, and the check is monotone.

The dry-run program prints 1 line per probe. In the player, the bright cells are the points where the scooter charges for the current mid, and the variables show `lo`, `hi`, `mid`, the stop count and `ans`. Before you press play, cover the last 4 columns of the table and fill them in yourself.
