## Problem

**For each window of k readings, find the smallest gap between sorted neighbours and how often it occurs.**

```text
Input                  Output
7 4                    10 2
50 20 60 30 80 30 30   10 1
                       0 1
                       0 2
```

For 50, 20, 60, 30 the sorted list is 20, 30, 50, 60 with gaps 10, 20, 10. The answer is `10 2`.

## Understand The Problem

- The window drops its oldest reading and takes one new reading.
- Equal readings are separate entries and give a gap of 0.
- The two closest readings are neighbours in sorted order, not in time.

> **Note:** A group of k readings always has exactly k − 1 gaps.

## Coming Up With The Solution

### Example 1: a window of three

Readings 4, 10, 7, 7 with k = 3. First window sorted: 4, 7, 10, gaps 3 and 3, so `3 2`. Then 4 leaves and 7 joins: 7, 7, 10, gaps 0 and 3, so `0 1`.

**Why this example?** It has a count of two and then a duplicate that makes the gap zero.

### Brute force

Sort each window from scratch. With k = 30000 and 30000 windows this is over 10^10 steps.

### Optimal

Keep the window in a multiset and the gaps in a map from gap to count. When `x` goes in between `p` and `s`, the gap `s - p` disappears and `x - p` and `s - x` appear. When a value leaves, the reverse happens. The first key of the map and its count are the answer. Each step changes a constant number of entries, so the total is O(n log k).

## Writing The Solution

Read the input, call `closestReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closest-meter-readings-in-each-run]]

The time complexity is O(n log k) and the extra space is O(k).

Common mistake: erasing a value from the multiset by value. That removes all its copies; erase one iterator only.

**Keep the neighbours' differences up to date and the minimum is always ready.**
