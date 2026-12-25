## Problem

**Find the shortest time range with at least `x` commits of `main` and `y` of `feature`.**

```text
Input       Output
4 3 2 2     3
10 3 7 20
8 15 9
```

The range 7 to 10 holds two commits of each branch and has length 3. No shorter range does.

## Understand The Problem

- The log is not sorted.
- Commits at the same second are all counted.
- The answer is `-1` when a branch has too few commits.

> **Note:** A stretch of length 0 is possible when enough commits share one second.

## Coming Up With The Solution

### Example 1: two main and one feature

Take main `2 9 11`, feature `10`, x = 2, y = 1. In order: 2, 9, 10, 11. At time 10 the window 2 to 10 is enough, length 8; drop 2 and only one main is left. At time 11 the window 9 to 11 is enough, length 2.

**Why this example?** The first window that works is not the best one.

### Brute force

Pair every run of x commits of main with every run of y commits of feature. This is O(n · m), up to 400 million pairs.

### Optimal

Put all commits in one list with a branch mark and sort it by time. Move the right end over the list and count each branch inside the window. While both counts are large enough, the window is valid, so record its length and remove the leftmost commit. Each commit enters once and leaves once.

## Writing The Solution

Read the input, call `shortestSpan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:short-window-with-both-branche-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: Shrinking with `if` instead of `while`. The window then keeps commits it no longer needs.

**Sort first; then both ends of the window only move forward.**
