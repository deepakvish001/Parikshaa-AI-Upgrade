## Problem

**Read the calls batch by batch, let each batch choose with frozen centres, then move the centres with the rate one over the count.**

```text
Input     Output
1         2.666667 3
5 2 1 2   8.000000 2
1
3
9
7
4
0
10
```

Centre 0 takes 1 and 3 and stands at 2; later the call 4 moves it by a third of the gap to 2.666667, the mean of 1, 3 and 4.

## Understand The Problem

- `start` is used only for the first choices: the first call has rate 1 and moves the centre fully onto itself.
- The counts live through all batches.
- The last batch may be shorter and still counts.

> **Note:** The final centre is the mean of the calls it took, but not always of the calls closest to it now. Early calls chose while the centres were still poor.

## Coming Up With The Solution

### Example 1: one batch of two calls

Centres 0 and 10, batch 4, 6.5. Frozen squared distances: 4 gives 16 and 36, so centre 0; 6.5 gives 42.25 and 12.25, so centre 1. The centres become 4 and 6.5.

**Why this example?** If centre 0 had moved to 4 first, the call 6.5 would have chosen it, with 6.25 against 12.25.

### Brute force

Keep every call in a list of its centre and average the whole list after each batch. It is right, but it stores all calls, which the device cannot do.

### Optimal

The old mean and the count are enough: the new mean is the old one plus the gap divided by the new count. For each batch build one distance table, pick the owners, and only then move the centres one call at a time.

## Writing The Solution

Read the input, call `running_centres`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d) and the extra space is O(batch k d).

Common mistake: Choosing and moving in one loop. The second call of the batch then sees centres that the first one has already moved.

**Choose with frozen centres, then move by one over the count.**
