A long beam in the weighbridge shed has `n` slots in a row, one stone in each. A stone hangs either on the left side or on the right side of the beam. The clerk writes `a[i] = +w` for a stone of `w` kg on the left and `a[i] = -w` for one on the right. The **reading** of the beam is the sum of all `a[i]`.

The shed has two bars, of lengths `k` and `m`. In one move you pick one bar, lay it over exactly that many neighbouring slots, and turn it. Every stone under it changes side, so each of those `a[i]` changes its sign.

**Find the largest reading you can get.** You may make any number of moves, also none, and use each bar as often as you like.

Write the function `bestReading(n, k, m, a)` (in Python and C: `best_reading`) that returns that reading.
