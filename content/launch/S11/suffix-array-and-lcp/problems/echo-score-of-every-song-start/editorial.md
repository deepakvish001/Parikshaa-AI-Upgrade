## Problem

**For every place, add up the lengths of the common beginning of its suffix with every other suffix.**

```text
Input   Output
abab    2 1 2 1
```

In `abab` only the pairs (1,3) and (2,4) match at all, for 2 and 1 notes.

## Understand The Problem

- The echo of `i` and `j` is the common prefix of the suffixes that start there.
- `j` must differ from `i`.
- Scores can pass the 32-bit range.

> **Note:** A song of equal notes gives the largest scores, about 2.4 billion for one place; keep 64-bit totals.

## Coming Up With The Solution

### Example 1: three sorted suffixes

Take `aab`. The sorted suffixes are `aab`, `ab`, `b` with neighbour LCPs 1 and 0. Going down, `ab` gets 1 from `aab`, and `b` gets 0. Going up, `ab` gets 0 and `aab` gets 1. The scores are 1 1 0.

**Why this example?** Each pair is seen once from above and once from below.

### Brute force

Compare every pair note by note. That is 2.4 billion pairs, and a repetitive song makes each comparison long.

### Optimal

In sorted order, the common prefix of two suffixes is the smallest LCP between them. Going down the order, the new LCP lowers every earlier value that is bigger than it. A stack keeps groups of equal values with their counts. Pop the groups that are not smaller than the new value, merge their counts, and fix the total. The total is what the current suffix gets from above. Do the same going up for the suffixes below.

## Writing The Solution

Read the input, call `echoScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:echo-score-of-every-song-start-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping a group and forgetting its count. Then some earlier suffixes vanish from the sum.

**A sum of running minimums is a monotonic stack with counts.**
