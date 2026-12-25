## Problem

**For each span of days, count the elephants that came before it and after it but not during it.**

```text
Input         Output
6 3           0
1 2 3 3 2 1   2
1 6           1
3 4
5 5
```

For days 3 to 4, elephant 1 came on days 1 and 6, and elephant 2 on days 2 and 5, so both are counted. Elephant 3 came only inside.

## Understand The Problem

- All three conditions must hold for the same elephant.
- Only the order of visits matters, not the size of the elephant numbers.
- The questions are all known before any answer is needed.

> **Note:** Because nothing changes between questions, they can be answered in any order.

## Coming Up With The Solution

### Example 1: one elephant with three visits

An elephant came on days 2, 5 and 9. Its pairs in a row are (2,5) and (5,9). For span 3 to 4, the pair (2,5) surrounds it. For span 6 to 8, the pair (5,9) surrounds it. For span 4 to 6, neither does, because of the visit on day 5.

**Why this example?** It shows that a surrounding pair exists exactly when the elephant is gone and back, and never twice.

### Brute force

For each question build the sets of elephants before, inside and after. That reads all n days for each of q questions.

### Optimal

An elephant is gone and back when two of its visits in a row, on days p and s, have p < l and s > r. There is at most one such pair per elephant. Sort the questions by l. As l grows, take each day p below l and add the next visit day of that elephant to a Fenwick tree. The answer is the number of stored days above r.

## Writing The Solution

Read the input, call `goneAndBack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:elephants-gone-then-back-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: looking only at the first and last visit of an elephant, and forgetting that it may have come inside the span.

**Turn "absent in the middle" into one gap between two visits in a row that covers the span.**
