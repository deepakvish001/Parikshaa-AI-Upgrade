## Problem

**After each takeover, count the pieces of the path and the kilometres of the guard who just took over.**

```text
Input    Output
10 6     3 4
3 6 1    4 4
5 8 2    2 8
1 4 2    4 1
4 4 1    3 9
9 10 2   1 10
1 10 1
```

Order 1 makes pieces 1-2 (none), 3-6 (guard 1) and 7-10 (none). Order 3 gives 1-4 to guard 2, who already has 5-8, so 1-8 is one piece.

## Understand The Problem

- Only piece boundaries matter, so `n` can be huge.
- An order can cut a piece at its left end, at its right end, or both.
- Equal neighbours must be joined.

> **Note:** A guard's kilometres fall whenever someone else takes part of them, so lengths must be subtracted.

## Coming Up With The Solution

### Example 1: a path of 8 km

Order `2 5 1` gives pieces 1, 2-5, 6-8: three pieces, 4 km. Order `4 6 2` cuts both neighbours: 1, 2-3, 4-6, 7-8. Guard 2 has 3 km. Order `4 6 1` turns the middle into guard 1, which joins 2-3: pieces 1, 2-6, 7-8.

**Why this example?** It shows a cut on each side and then a join.

### Brute force

Rebuild the full list of pieces for each order. With 100000 orders the list itself can grow past 100000, so this is about 10^10 steps.

### Optimal

Store an ordered map from the first kilometre of a piece to its guard. Add a key at `l` and at `r + 1`, copying the guard that covers them. Walk the keys from `l` to `r`, subtract each length from its guard, and erase them. Insert `l` with `g` and add the length to `g`. Then look at both neighbours and join equal ones. An order adds at most three keys and every key is erased once, so the total is O(q log q).

## Writing The Solution

Read the input, call `guardPath`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forest-guard-stretches-pieces-run]]

The time complexity is O(q log q) in all and the extra space is O(q).

Common mistake: forgetting the cut at `r + 1`. The part to the right silently takes the new guard or no guard.

**Store the borders, not the kilometres.**
