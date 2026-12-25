## Problem

**For each start and limit, find the longest meeting whose count times largest minutes stays within the limit.**

```text
Input         Output
6 4           3 2 0 2
3 1 4 1 5 2
1 13
2 9
5 4
1 6
```

From position 1 the values for 1, 2, 3 and 4 requests are 3, 6, 12 and 16, so with 13 minutes the answer is 3.

## Understand The Problem

- The meeting is a run of the queue that starts at `s`.
- Its length is the count times the largest minutes in it.
- The answer is 0 when the first request is already too slow.

> **Note:** Adding a request never makes the meeting shorter.

## Coming Up With The Solution

### Example 1: a slow request in the middle

Take minutes `2 2 8 1`, start 1, x = 20. One request lasts 2, two last 4, three last 3 × 8 = 24. So the answer is 2, although the fourth request is fast.

**Why this example?** A fast request after a slow one cannot help, which is why the search is safe.

### Brute force

Walk forward from s for every question. This is O(n · q), more than a billion steps.

### Optimal

Both the count and the maximum only grow with the length, so their product is monotonic and we can binary search the length. A sparse table stores the maximum of every block of length 1, 2, 4 and so on. Any range is covered by two such blocks, so each check is O(1). Compare the product in 64 bits.

## Writing The Solution

Read the input, call `meetingLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:review-meeting-equal-slots-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: Reading only the first block of the sparse table, which misses the end of the range.

**A monotonic condition plus fast range maximum gives each answer in logarithmic time.**
