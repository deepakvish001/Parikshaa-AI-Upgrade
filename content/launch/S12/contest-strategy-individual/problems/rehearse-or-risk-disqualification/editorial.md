## Problem

**Choose at most m events to rehearse so that the worst case is best.**

```text
Input   Output
4 1 2   11
10 4
9 8
7 1
3 3
```

Rehearsing the 9-point event leaves 3 points after the judges, plus its sure 8.

## Understand The Problem

- Rehearsed events cannot be disqualified.
- The judges answer your choice, so no luck is involved.
- You may rehearse fewer than m.

> **Note:** The events that the judges would take change when your choice changes.

## Coming Up With The Solution

### Example 1: the judges move on

Take events (10, 1) and (9, 8) with m = 1 and k = 1. Rehearse the first: 1 sure, then 9 is removed, total 1. Rehearse the second: 8 sure, 10 removed, total 8.

**Why this example?** It shows that the largest bold value is not always the one to protect.

### Brute force

Try every set of rehearsed events. That grows as 2 to the power n.

### Optimal

The sum of the k largest of some values is the smallest `k·t + Σ max(0, v − t)` over t. So the certain score is the largest, over t, of `Σ min(bold, t)` over unrehearsed events, plus the sure points, minus `k·t`. For a fixed t, rehearsing changes `min(bold, t)` into sure, a gain only when `sure > t`, and then it is `sure − t`. Take the m largest such. Only t = 0 or a bold value is needed; sorting and prefix sums do each in O(log n).

## Writing The Solution

Read the input, call `safeScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rehearse-or-risk-disqualificat-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: rehearsing the largest values, or one event at a time by greedy gain.

**A "remove the k largest" adversary becomes easy once you guess the threshold.**
