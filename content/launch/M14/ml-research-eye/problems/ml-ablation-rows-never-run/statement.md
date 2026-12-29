From a partial ablation table, find which effects are fixed, which are tangled together, and the fewest extra runs to settle one.

**Write two functions:**

- `blind(runs, k)` returns (1) the largest number of blind changes none of which is a sum of multiples of the others, and (2) a label per effect: `0` if free; else its group number, groups numbered 1, 2, … in order of first appearance.
- `fewest_extra(runs, k, a, b)` returns the fewest runs (any on/off settings) to add so that one effect becomes free: part `a` if `b` is 0, else pair (`a`, `b`). Return 0 if already free.

`runs` are strings like `"0110"`; character `i` is `1` if part `i` is on.

A full ablation needs $2^k$ runs. The true score of a run with set $S$ of parts on is exact:

$$\text{score}(S) = b + \sum_{i \in S} w_i + \sum_{i < j,\ i, j \in S} w_{ij}$$

No higher effects; effects are any real numbers. Effect order: base, parts 1 to `k`, pairs (1,2), (1,3), …, (1,k), (2,3), …, (k−1,k).

- A **blind change** adds numbers to the effects, not all zero, leaving every table score unchanged. It **touches** the effects with non-zero numbers.
- **Free**: no blind change touches it.
- A blind change is **minimal** if no other touches only some of its effects, and fewer.
- Two effects are **mixed** if a minimal blind change touches both. Mixing chains into one **group**.
