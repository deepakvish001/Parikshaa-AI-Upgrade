A drilling machine is cutting a tunnel through a hill. The next `n` hours are planned. If the machine drills during hour `i`, the profit of the company changes by `a[i]` rupees. It can be negative: in hard rock the drill bits cost more than the work earns. A resting hour changes nothing.

The machine drills in **runs**: a run is a block of hours in a row, and it has a resting hour (or the start or end of the plan) on both sides.

- Every run lasts at least `l` and at most `r` hours.
- After a **short** run, of at most `m` hours, the machine must rest for at least `g` hours before the next run.
- After a **long** run, of more than `m` hours, it must rest for at least `h` hours.

**Find the largest total profit.** Drilling nothing at all is allowed and gives `0`.

Write the function `bestDig(n, l, m, r, g, h, a)` (in Python and C: `best_dig`).
