## Problem

**Split the orders between two smiths, one `k` times slower, to minimise the sum of `w · finish time`.**

```text
Input   Output
3 2     31
3 3
2 4
4 1
```

The two short, costly orders go to the master, and the cheap long one waits at the other anvil, for 8 + 15 + 8.

## Understand The Problem

- Both work at the same time, so their clocks are separate.
- The fine depends on the finishing minute, so the sequence matters too.
- One smith may stay idle.

> **Note:** There are two decisions, sequence and split, and the first one can be fixed in advance.

## Coming Up With The Solution

### Example 1: swapping two neighbours

One smith has orders A (t = 4, w = 1) and B (t = 1, w = 3) starting at minute 0. A first costs `4 + 3·5 = 19`. B first costs `3 + 1·5 = 8`. B has the smaller `t/w`.

**Why this example?** It shows that the comparison of two neighbours depends on time and fine together.

### Brute force

Try every split and every sequence, about `n! · 2^n` plans, hopeless beyond a few orders.

### Optimal

Swapping neighbours A, B of one smith changes the cost by `t_B·w_A - t_A·w_B` (times 1 or `k`), so increasing `t/w` is best for both. Process orders in that sequence. Keep `dp[x]`, the least fine when the master has `x` minutes. If the total so far is `P`, the apprentice has `P - x`. Giving the order to the master costs `w·(x+t)`; to the apprentice, `w·k·(P-x+t)`.

## Writing The Solution

Read the input, call `smallestFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:master-and-slow-apprentice-fin-run]]

The time complexity is O(n · S), S is the sum of all t and the extra space is O(S).

Common mistake: giving each order to whoever finishes it sooner, sorting by fine or time alone, or using 32-bit totals.

**Fix the sequence with a swap argument, then use DP only for the choice.**
