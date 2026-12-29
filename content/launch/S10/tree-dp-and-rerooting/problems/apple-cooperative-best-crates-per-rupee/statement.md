There are `n` villages. For every `i ≥ 2` one road joins village `i` to an older village `par[i]`, which has a smaller number, so the villages form a tree.

Choose at least one village so that the chosen villages are **connected** using only roads between them.

- Chosen village `i` brings `crates[i]` crates a day and costs `staff[i]` rupees a day.
- Every road between two chosen villages costs money: the road from `par[i]` to `i` costs `road[i]` rupees a day.
- One fixed fee of `fee` rupees a day is paid, whatever the size.

**Find the largest possible total crates divided by total daily cost.** Give it as a fraction `p q` in lowest terms. If every village brings 0 crates, the answer is `0 1`.

Write the function `bestCooperative(n, fee, crates, staff, par, road)` (in Python and C: `best_cooperative`) that returns `p` and `q`.
