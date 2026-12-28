## Problem

**Do a given number of Newton rounds on a logistic loss with a small penalty, halving each jump while it makes the loss higher.**

```text
Input         Output
1             2.507585741 2.507228215 2.507228204
4 1 3 0.100   -1.218104534 0.540432295
0.000 0.000
1.000 0
2.000 1
3.000 0
4.000 1
```

The first jump comes from the bend 1.1, 2.5, 7.6 and the slope (0, -1). After 3 rounds $J$ changes only in the eighth decimal.

## Understand The Problem

- The slope is a sum over the candidates, not a mean.
- The base has the same penalty as the weights.
- Halving compares with the loss at the start of the round.

> **Note:** Near the lowest point the number of right digits about doubles in each round. That is why 5 rounds are often enough.

## Coming Up With The Solution

### Example 1: one weight, one row

One clue 1 with result 1, the penalty 1, and only one weight, now 0. The slope is -0.5 and the bend 0.25 + 1 = 1.25. The jump is -0.4, so the weight becomes 0.4. The loss falls from 0.693147 to 0.593015.

**Why this example?** All four points of a round can be checked by hand on it.

### Brute force

Loops over candidates and over pairs of clues take n · d · d steps a round. With 1600 candidates, 80 clues and 12 rounds that is about 120 million multiplications, too slow in plain Python.

### Optimal

Keep the table with the column of ones. A round makes the scores, both chances (of a pass and of a fail, each from a safe formula), the slope by one product and the bend by one product of the row-weighted table. The usual form of this method solves a weighted least squares problem with the targets $z + (y - p) / (p (1 - p))$. On paper it is the same; for a sure candidate it divides 0 or 1 by 0. In $g$ and $H$ such a candidate only adds his miss to the slope and nothing to the bend. When all candidates are sure, $H$ is almost $\lambda I$, the jump is huge, and the halving brings it back.

## Writing The Solution

Read the input, call `newton_passes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps (n d^2 + d^3)) and the extra space is O(n d).

Common mistake: Making the loss with the logarithm of a rounded chance. The halving then compares infinity with infinity and stops at once, or never.

**Multiply by small numbers, never divide by them, and check the loss before you land.**
