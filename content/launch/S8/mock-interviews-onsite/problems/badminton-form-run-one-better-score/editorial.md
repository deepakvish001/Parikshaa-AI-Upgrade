## Problem

**For every match find how far back you can go with at most one better score.**

```text
Input         Output
6             1 2 3 2 4 2
5 3 4 2 3 1
```

The fifth match scored 3. Going back it meets 2, then 4 (one better), then 3, then 5, which is one too many, so the run is 4.

## Understand The Problem

- Better means strictly more points.
- The run ends at the current match and is as long as allowed.
- It stops just after the second nearest better match.

> **Note:** If there are fewer than two better matches before it, the run is the match number itself.

## Coming Up With The Solution

### Example 1: two better scores apart

Take 8, 1, 6, 2, 3. For the last match, 3, the better scores before it are 6 and 8. The second of them is 8 at match 1, so the run is 5 − 1 = 4.

**Why this example?** It shows that only the second better score matters, however many small ones lie between.

### Brute force

Walk back from each match and count better scores. With rising scores every walk reaches the start, about 5 billion steps.

### Optimal

Read the matches from right to left, so that a match can answer the ones after it. Keep two stacks: matches that have seen no better score and matches that have seen one. When a match arrives, every smaller match in the second stack has now seen its second one, so fill its run. Then every smaller match in the first stack moves to the second, keeping the order. Each match enters each stack once.

## Writing The Solution

Read the input, call `formRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badminton-form-run-one-better-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: moving items one by one straight across, which reverses their order and breaks the second stack.

**For the second greater value, let items climb from one stack to the next.**
