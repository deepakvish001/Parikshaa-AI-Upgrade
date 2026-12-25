## Problem

**How can two windows book seats at once without selling a seat twice?**

```text
Input   Output
5 3     2 1
2 2     0 1
2 2     1 0
1 1
```

The first turn takes `2 + 2` seats and leaves `1`. A request for `2` can no longer be met, but a request for `1` can.

## Understand The Problem

- A turn with `2` windows runs your method in two threads at once.
- Both ask for the same `k`, so the number that succeed is fixed.

> **Note:** a check and a change are safe only if the change notices that the check is out of date.

## Coming Up With The Solution

### Example 1: the last seats

Say `4` seats are left and both windows want `3`. Both read `4`. The first calls `compareAndSet(4, 1)` and wins. The second calls the same, but the value is now `1`, so it gets `false`. It reads `1`, sees that `1 < 3`, and refuses. Had both wanted `2`, the second would read `2` and succeed.

**Why this example?** it needs the retry and the second check, the two things that are easy to forget.

### Brute force

Guard the check and the subtraction with one lock. It is correct, but a window that is slow inside the lock makes the other window wait.

### Optimal

`compareAndSet(old, new)` writes only if the value is still `old`, as one atomic step. So read the count, refuse if it is too small, and try to set the smaller count. A failed set means the count moved, so go back and read and check again. No lock is held, and at least one window always makes progress.

## Writing The Solution

Read the input, call `book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: checking once and then retrying only the set; the retry can sell seats that another window has already taken.

**A retry must repeat the check, not just the write.**
