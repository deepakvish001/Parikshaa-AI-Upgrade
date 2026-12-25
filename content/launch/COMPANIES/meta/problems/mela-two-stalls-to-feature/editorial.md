## Problem

**Find the best score of two stalls of different kinds that are at least g apart, with the pair.**

```text
Input       Output
5 2 1       14 2 4
8 9 4 7 6
1 2 1 1 2
```

Stalls 2 and 4 give 9 + 7 - 2 = 14. Stalls 1 and 5 give only 10, and stalls 3 and 5 give 8.

## Understand The Problem

- The pair must have two different kinds.
- The gap `j - i` must be at least `g`, and every place of the gap costs `c`.
- Scores can be negative, so `NONE` is not the same as a bad score.

> **Note:** One best left stall is not enough, because it may share the kind of stall j.

## Coming Up With The Solution

### Example 1: one strong kind

Take ratings 10, 8, 9 with kinds 1, 2, 1, gap 1 and cost 0. For the third stall the best left stall has its own kind, so it must take the stall rated 8 and scores 17.

**Why this example?** It shows why a second best of another kind is needed.

### Brute force

Try all pairs that are allowed. With 50000 stalls this is more than a billion pairs.

### Optimal

Write the score as `(rating[i] + c*i) + (rating[j] - c*j)`. When `j` moves, stall `j - g` becomes usable. Keep the best left part with its kind, and the best left part of any other kind. At most one of the two clashes with stall `j`, so one of them is the right choice.

## Writing The Solution

Read the input, call `bestPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-two-stalls-to-feature-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the two largest left parts without checking that their kinds differ.

**When one group is forbidden, keep the best of two different groups.**
