## Problem

**After every match, find the sum of the k highest scores so far.**

```text
Input         Output
6 3           5 7 15 15 22 24
5 2 8 1 9 7
```

With `k = 3`, after scores 5, 2, 8, 1 the best three are 8, 5 and 2, so the rating stays 15 when 1 arrives.

## Understand The Problem

- The rating is printed after every match, not only at the end.
- Before `k` matches, every score counts.
- Equal scores count separately.

> **Note:** The data is a stream. A score that falls out of the best `k` can never come back, so we may forget it.

## Coming Up With The Solution

### Example 1: keeping the two best

Take `k = 2` and scores 6, 3, 8, 2. We keep 6, then 6 and 3. The score 8 is above 3, so 3 leaves and the sum is 14. The score 2 is below 6, so nothing changes.

**Why this example?** It shows both cases: a score that enters and a score that is ignored.

### Brute force

Store every score, sort after each match and add the top `k`. For 50000 matches the sorting alone is billions of steps, and memory grows with the stream.

### Optimal

The only score that can leave is the smallest one kept. A min-heap gives it at once. While the heap has fewer than `k` scores, push and add. After that, compare the new score with the top; if it is larger, swap them and adjust the sum. This uses O(k) memory, however long the stream is.

## Writing The Solution

Read the input, call `bestTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-k-league-scores-running-t-run]]

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: using a 32-bit sum. 50000 scores of 10^9 need `long long` or `long`.

**In a stream, keep only what can still matter and update the answer by the change.**
