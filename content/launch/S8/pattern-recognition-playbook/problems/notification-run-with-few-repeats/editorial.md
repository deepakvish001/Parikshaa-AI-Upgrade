## Problem

**Find the longest run of notifications with at most `k` repeats.**

```text
Input         Output
6 1           4
4 8 4 9 8 8
```

With `k = 1`, the run `4 8 4 9` has only the second 4 as a repeat. Adding the next 8 makes a second repeat, so no run of 5 works.

## Understand The Problem

- The first notification of an app inside the run is free.
- Every later one from the same app costs one repeat.
- The run must be consecutive.

> **Note:** A repeat is judged inside the chosen stretch only. An app seen before the stretch does not count.

## Coming Up With The Solution

### Example 1: three copies of one app

Take `1 1 1 2 3` with `k = 1`. The window grows to `1 1` with one repeat. The third 1 makes two, so the left 1 leaves and the window is `1 1` again. Then `1 1 2` and `1 1 2 3` stay at one repeat. The answer is 4.

**Why this example?** It shows that one app can cause many repeats, and that the left end moves only when the limit is passed.

### Brute force

From every start, extend to the right and count repeats with a set. When `k` is large nothing stops early, so 100000 starts cost about 5 billion steps.

### Optimal

Repeats only grow when the window grows and only fall when it shrinks. So for each new right end, the left end never needs to go back. Keep the count of each app in the window. A new copy of a present app adds a repeat. While repeats are above `k`, remove the left item; if copies of it remain, one repeat goes away. Record the window length.

## Writing The Solution

Read the input, call `longestCalm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:notification-run-with-few-repe-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting apps that appear twice instead of counting extra copies. Three copies of one app are two repeats.

**When a shorter piece of a good stretch is also good, use a sliding window.**
