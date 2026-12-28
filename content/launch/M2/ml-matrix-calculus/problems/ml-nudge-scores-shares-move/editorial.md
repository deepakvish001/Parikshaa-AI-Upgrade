## Problem

**Find the share of every dish and the speed at which it changes when all scores move together in a given direction.**

```text
Input            Output
1                0.333333333 0.333333333 0.333333333
2 3 2.0          0.666666667 -0.333333333 -0.333333333
0.00 0.00 0.00   0.333333333 0.333333333 0.333333333
7.00 7.00 7.00   0.000000000 0.000000000 0.000000000
6.00 0.00 0.00
4.00 4.00 4.00
```

The first score moves at 6 and the others stand still, so the mean speed is 2. The first is 4 above it: 4 / 3 / 2 = 2/3.

## Understand The Problem

- Each row has its own shares; nothing is added over rows.
- The speeds of a row always add to 0, since the shares always add to 1.
- `tau` acts twice: inside the shares and once more in the speed.

> **Note:** A dish whose score rises can still lose screen. It gains only when it rises faster than the mean.

## Coming Up With The Solution

### Example 1: two dishes, one ahead

Take the shares 0.8 and 0.2, tau 1, and the speeds 1 and 6. The mean speed is 0.8 + 1.2 = 2. The first dish changes at 0.8·(1 - 2) = -0.8, the second at 0.2·(6 - 2) = 0.8.

**Why this example?** The first score rises, yet its share falls, because the second rises faster.

### Brute force

Build the table of every share against every score. For 20000 dishes that is 400 million cells, 3.2 GB, for a single row.

### Optimal

The table has $p_i$ on the diagonal, minus $p_i p_j$ everywhere, all divided by $\tau$. Times `v` this is $p_i v_i - p_i \sum_j p_j v_j$. The sum is the same for the whole row, so compute it once. For the shares, take the row's largest score away first: they do not change, and `exp` never sees a number above 0.

## Writing The Solution

Read the input, call `shares_and_change`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Using only $p_i(1 - p_i)v_i$. That is the diagonal of the table, right only when no other score moves.

**A share moves by how much faster its score runs than the average of the crowd.**
