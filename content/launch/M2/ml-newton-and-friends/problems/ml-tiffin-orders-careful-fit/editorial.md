## Problem

**Fit a curve by jumps, where a damping number decides how bold each jump is.**

```text
Input   Output
2       1.625000000 0.875000000 0.625000000 0.336209311 0.333333333
2 1 1   1.200000000 0.000000000 2.200000000 2.720000000 0.333333333
1 0 0
0 1
2 4
2 1 1
0 0 1
2 2
3 5
```

In case 1 the promised drop is 9.17 and the true drop 9.66, so the jump is kept. In case 2 `a` starts at 0, so the curve cannot feel `b`, and `b` does not move.

## Understand The Problem

- The promised drop comes from the straight-line picture of the curve, the true drop from the curve itself.
- A bad try changes only `damp`. The point and its miss stay.
- The last `damp` is part of the answer, so every good and bad try leaves its mark.

> **Note:** With a large `damp` the jump is short and goes straight downhill. With a small one it is the full least-squares jump. One number slides between the two.

## Coming Up With The Solution

### Example 1: a jump in one unknown

Suppose there is one unknown with $J^\top J = 4$ and $J^\top r = 8$, and `damp` is 4. The jump is -8 / 8 = -1. The promised drop is 16 - 4 = 12. If the true drop is 0.5, it is under 1.2, so we stay and `damp` becomes 16. The next jump is -8 / 20 = -0.4.

**Why this example?** It shows a drop that is real but too small to be trusted.

### Brute force

Loops over the readings do the same work. For 40000 readings and 40 tries that is 1.6 million rows, each with an `exp` and twelve products.

### Optimal

Keep `p`, `r` and the miss together as the state. Build `J` from three columns, solve the 3 by 3 system, and compute the promised drop from `r + J s`. Look at the new place without touching the state. If the new miss is finite and the drop is large enough, swap the state and lower `damp`; if not, only raise it. Zero or equal columns do no harm, because `damp` adds a positive amount in every direction.

## Writing The Solution

Read the input, call `careful_fit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries * n) and the extra space is O(n).

Common mistake: Testing "is it worse?" instead of "is it good?". When the new miss is `nan`, every comparison is false, and the broken point is accepted.

**Trust a jump only as far as its promise came true.**
