## Problem

**Give the k-th smallest swing among all windows of readings.**

```text
Input         Output
4 6           8
72 80 75 90
```

The four single readings give four zeros. Then come 5, 8, 8, 15, 15 and 18, so the sixth number is 8.

## Understand The Problem

- A window is a run of neighbouring readings.
- Every window counts, even if two have the same swing.
- `k` can be as large as five billion.

> **Note:** The answer lies between 0 and the difference of the largest and smallest reading.

## Coming Up With The Solution

### Example 1: three readings

Readings 2, 9, 4. The windows are 2, 9, 4, then 2 9, 9 4, and 2 9 4. Their swings are 0, 0, 0, 7, 5 and 7. With k = 4 the answer is 5.

**Why this example?** It shows that a longer window never has a smaller swing than a window inside it.

### Brute force

Make the swing of every window and sort. With 100000 readings that is five billion numbers, too much for time and memory.

### Optimal

Ask a yes or no question: are there at least `k` windows with swing at most `x`? The answer only turns from no to yes as `x` grows, so binary search `x`. To count, move the right end, keep the indexes of possible maximums and minimums in two deques, and move the left end forward while the swing is over `x`. Then `right - left + 1` windows end here. Each index enters and leaves a deque once.

## Writing The Solution

Read the input, call `kthSwing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heart-monitor-kth-smallest-swi-run]]

The time complexity is O(n log V), V is the range of readings and the extra space is O(n).

Common mistake: keeping the count in a 32-bit integer, or testing more than `k` instead of at least `k`.

**To find a k-th value among too many, search the value and count how many are below it.**
