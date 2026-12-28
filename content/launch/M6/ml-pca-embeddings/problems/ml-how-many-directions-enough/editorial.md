## Problem

**Turn pattern strengths into shares of variance and keep the fewest strong patterns that reach the wanted percent.**

```text
Input     Output
2         16.000000 4.000000 4.000000 1.000000
5 4 80    0.640000 0.160000 0.160000 0.040000
8 4 4 2   2 22
3 9 90    0.000000 0.000000 0.000000
0 0 0     0.000000 0.000000 0.000000
          0 9
```

The shares are 0.64, 0.16, 0.16 and 0.04. After two patterns the sum is 0.80, which is exactly the wanted 80 percent.

## Understand The Problem

- The divisor n - 1 changes the variances but not the shares, because it cancels.
- Shares never rise, so taking the strongest first always gives the fewest patterns.
- The averages must be stored too, or the table cannot come back.

> **Note:** In sample 1 the 22 stored numbers are more than the 20 of the table. Keeping patterns saves space only when both sides of the table are large.

## Coming Up With The Solution

### Example 1: a week of three meters

n is 7 and the strengths are 6, 6, 3 with 85 percent wanted. The squares are 36, 36, 9, together 81. The shares are 0.444, 0.444, 0.111. The running sum is 0.444, 0.889: two patterns are enough. The stored numbers are 7 · 2 + 3 · 2 + 3 = 23.

**Why this example?** With plain strengths the shares would be 0.4, 0.4, 0.2, and three patterns would seem necessary.

### Brute force

For each k add the first k shares again. With 300 patterns that is about 45,000 additions a case, which works but repeats the same sums.

### Optimal

Square the whole array at once, divide by n - 1, then by the total. `cumsum` gives the share of the first 1, 2, ... patterns. Compare it with the wanted part, less the tiny slack: the first true place, plus one, is k. Check a total of 0 before dividing.

## Writing The Solution

Read the input, call `keep_enough`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) and the extra space is O(r).

Common mistake: Leaving out the slack. Ten shares of 0.1 add up to a little under 1 in floating point, so 100 percent would never be reached.

**Strengths are squared before they are compared.**
