## Problem

**How do you run one thread per bundle, all together, and return the totals in bundle order?**

```text
Input        Output
3            90 70 60
2 40 50      220
1 70
3 10 20 30
```

The three totals are 90, 70 and 60. They stand in the order of the bundles, although the teacher of the third bundle may finish first, and their sum is 220.

## Understand The Problem

- All teachers must be working at once: `check` waits until every one of them has started.
- The finishing order is not yours to choose, so it must not decide the order of the list.

> **Note:** `start` begins a thread and returns at once; `join` waits until that thread has ended.

## Coming Up With The Solution

### Example 1: two teachers, the second one quicker

Take two bundles with totals 12 and 8. We make a list of two empty places and two threads. We start both. The second teacher finishes first and writes 8 into place 1. Later the first writes 12 into place 0. Only after both joins do we return `[12, 8]`.

**Why this example?** the quicker thread wrote first and still ended up second.

### Brute force

Call `check` for one bundle after another, or start a thread and join it at once. The additions are the same, but only one teacher works at a time, and here `check` would wait for ever for the others.

### Optimal

Make the result list with one place per bundle. Build a thread for each index with a small function that stores its value at that index. Start them all in one loop. Join them all in a second loop. After the last join every place is filled, so the list can be returned safely. No lock is needed, because no two threads write to the same place.

## Writing The Solution

Read the input, call `check_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total sheets) and the extra space is O(n).

Common mistake: writing `t.start()` and `t.join()` in the same loop, which runs the threads one after another; or appending results, which keeps the finishing order.

**Start them all, join them all, and give every thread its own place.**
