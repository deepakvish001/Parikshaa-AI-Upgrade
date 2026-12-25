There are `n` apple villages on a mountain. For every `i ≥ 2` one road joins village `i` to an older village `par[i]`, which has a smaller number. So there is exactly one route between any two villages.

Some villages will form one **cooperative**. The member villages must be **connected**: you can go from any member to any other using only roads between members. At least one village must join.

- Member village `i` brings `crates[i]` crates of apples a day.
- It costs `staff[i]` rupees a day to run.
- Every road between two members must be kept open. The road from `par[i]` to `i` costs `road[i]` rupees a day.
- The cooperative pays one fixed licence fee of `fee` rupees a day, whatever its size.

**Find the largest possible number of crates per rupee**, that is, total crates divided by total daily cost. Give it as a fraction `p q` in lowest terms. If every village brings 0 crates, the answer is `0 1`.

Write the function `bestCooperative(n, fee, crates, staff, par, road)` (in Python and C: `best_cooperative`) that returns `p` and `q`.
