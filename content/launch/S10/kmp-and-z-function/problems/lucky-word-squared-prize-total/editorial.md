## Problem

**Add, over every ticket, the square of the number of places where the lucky word appears.**

```text
Input   Output
8 2     106
abab
```

For `abab` and 8 letters, single places give 80. Overlapping pairs exist only at distance 2 and give 12, the separate pair gives 1, and pairs count twice.

## Understand The Problem

- `x²` counts ordered pairs of places `(i, j)` in one ticket, with `i = j` allowed.
- Swapping the sums, we count for each pair the tickets that have the word at both places.
- There are `n - m + 1` start places.

> **Note:** `n` is up to 10^12, so only formulas and the periods of the word can be used.

## Coming Up With The Solution

### Example 1: a word with two different periods

Take `aabaa`. Its borders are `aa` and `a`, so two copies can start 3 or 4 places apart, never 1 or 2. Both distances must be added, although 4 is not a multiple of 3.

**Why this example?** It shows that one period is not enough; the whole border chain is needed.

### Brute force

Making all `k^n` tickets is only possible for about 20 letters.

### Optimal

A pair with `i = j` fixes `m` letters, giving `(n - m + 1) · k^(n - m)` in total. Take `i < j` and `d = j - i`. If `d ≥ m`, the two words are separate and `k^(n - 2m)` tickets have both; with `f = n - 2m + 1 > 0` there are `f(f+1)/2` such pairs. If `d < m`, the copies must agree where they overlap, so `d` is a period of `p`, and then `k^(n - m - d)` tickets have both, for `n - m + 1 - d` pairs. Periods are `m` minus each border on the prefix-function chain. Double the pair sum.

## Writing The Solution

Read the input, call `totalPrize`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lucky-word-squared-prize-total-run]]

The time complexity is O(m log n) and the extra space is O(m).

Common mistake: applying the far-pair formula when `f` is negative, or multiplying `f(f+1)` without reducing first.

**A square of a count is a sum over pairs, and overlapping pairs live only at periods.**
