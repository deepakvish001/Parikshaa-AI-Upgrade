## Problem

**Count the runs of days in a row whose average is exactly `p/q`.**

```text
Input       Output
5 5 2       3
2 3 1 4 5
```

The target is 2.5 packets. (2, 3) totals 5 over 2 days, (1, 4) totals 5 over 2 days, and (2, 3, 1, 4) totals 10 over 4 days.

## Understand The Problem

- A stretch is chosen by its first and last day, so there are `n(n+1)/2` of them.
- `p/q` can be a fraction, so compare without dividing.
- The answer can reach about 5 billion.

> **Note:** Testing the average with decimals is risky: tiny rounding errors make two equal totals look different.

## Coming Up With The Solution

### Example 1: a target of one and a half

Take `p/q = 3/2` and days 1, 2, 2. The new values `2a - 3` are -1, 1, 1. The running totals are 0, -1, 0, 1. Only the two zeros are equal, so there is one stretch: days (1, 2).

**Why this example?** The example shows how a fraction target becomes a zero total with whole numbers only.

### Brute force

Try every start and grow the stretch day by day, checking `total * q == p * days`. With 100000 days this is about 5 billion checks, far too slow.

### Optimal

Average equals `p/q` means `q * total = p * days`, which is the same as the sum of `q * a[i] - p` being 0. A stretch sum is the running total at its end minus the running total before it. So it is 0 exactly when those two totals are equal. Walk once, and for each total add the number of earlier equal totals, then record it. Start with total 0 recorded once, for stretches that begin on day one. The numbers stay below `10^11`, so 64-bit integers are exact.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-kirana-exact-average-str-run]]

The time complexity is O(n) with a hash map, O(n log n) by sorting and the extra space is O(n).

Common mistake: dividing `p` by `q` first. Whole-number division loses the fraction, and floating point makes equal totals unequal.

**Move the target inside each value, and "average is p/q" becomes "sum is zero".**
