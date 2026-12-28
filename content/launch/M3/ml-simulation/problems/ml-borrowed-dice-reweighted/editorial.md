## Problem

**Turn averages over games played with loaded dice into averages for fair dice, and say how many games really count.**

```text
Input                     Output
1                         3.000000000 3.000000000 1.000000000
2 4
-1000 -1000 -inf -1000
-2000 -2000 -1000 -2000
3 6 9 0
1 0 5 2
```

The log weights are 1000, 1000, minus infinity and 1000. Three equal weights and a zero make plain means over three games.

## Understand The Problem

- The rows of `values` are things, the columns are games; the weights go along the columns.
- A weight of 0 is fine: that game is left out of both sums.
- $E$ is between 1 and `n`.

> **Note:** A small $E$ is a warning. With 1,000 games and $E$ = 3 the mean is about as shaky as one from three fair games.

## Coming Up With The Solution

### Example 1: three games

Take log weights 0, 0 and $\log 2$, so the weights are 1, 1, 2, and values 4, 8, 6. The weighted sum is 4 + 8 + 12 = 24 and the weights add to 4: the mean is 6. $E$ is 16 / 6, about 2.67, a little less than 3.

**Why this example?** The numbers are small enough to check by hand, and one game counts double.

### Brute force

Work out each game's share alone, comparing it with every other game. It is safe, but 6,000 games need 36 million steps.

### Optimal

Both fractions stay the same when all weights are multiplied by one number, because it cancels. So subtract the largest log weight before using `exp`. The top weight becomes 1 and the others lie between 0 and 1. Those that become 0 are too small to matter. Then `values @ weights` gives all weighted sums at once.

## Writing The Solution

Read the input, call `fair_means`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n) and the extra space is O(n).

Common mistake: Calling `exp` on the plain difference. At 1000 it is infinite, at -1000 it is 0, and the division gives `nan`.

**Stay in logs until the largest one is 0.**
