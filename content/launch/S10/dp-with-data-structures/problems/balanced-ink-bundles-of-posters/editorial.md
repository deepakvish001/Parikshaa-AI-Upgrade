## Problem

**Count the ways to cut a row of C and B posters into bundles whose two counts differ by at most D.**

```text
Input    Output
6 1      16
CCBCBB
```

All 16 cuttings of CCBCBB with every difference at most 1 are counted.

## Understand The Problem

- A cut may be after any poster except the last.
- The difference uses the counts inside one bundle only.
- The answer can be 0, for example when D = 0 and n is odd.

> **Note:** With +1 for C and -1 for B, a bundle's difference is the change of the running total between its two cuts.

## Coming Up With The Solution

### Example 1: two equal halves

Take CBCB with D = 0. The running total is 0 at the start, after 2 and after 4. So a cut may be only after poster 2, giving 2 ways: whole row, or CB and CB.

**Why this example?** It shows that only positions with equal totals connect.

### Brute force

ways[i] is the sum of ways[j] over all j whose bundle is balanced. Walking back from every i costs about 20 billion steps at n = 2·10^5.

### Optimal

ways[i] sums ways[j] with the total at j within D of the total at i. Keep a bucket of ways for each total. The total moves by 1, so the window of allowed totals gains one bucket and loses one, and the sum is updated in constant time.

## Writing The Solution

Read the input, call `countBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:balanced-ink-bundles-of-poster-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to add the new ways into the window as well as into its bucket, or leaving a negative remainder after subtracting.

**A window over values that moves by one needs no tree.**
