## Problem

**Find the total of three different players that is closest to the target.**

```text
Input         Output
5 10          9
12 -4 8 1 3
```

The players with `-4`, `1` and `12` give 9, which is 1 away from 10. No total is exactly 10, and 9 is the smallest among the closest ones.

## Understand The Problem

- Three different players means three different places, even with equal scores.
- Scores and target can be negative.
- A total can reach 3 billion, so it does not fit in a 32-bit integer.

> **Note:** On a tie in closeness the smaller total wins.

## Coming Up With The Solution

### Example 1: a small sorted row

Take scores `1, 4, 5, 9` and target 16. Fix 1: the pair 4 and 9 gives 14, so move left. Then 5 and 9 gives 15, the best so far. Fix 4: 5 and 9 gives 18, which is 2 away. The answer stays 15.

**Why this example?** The best total comes from the first fixed score, and a later total is farther. So you must keep the best and not the last.

### Brute force

Try all groups of three. For 2000 players this is about 1.3 billion groups, far too slow in one second.

### Optimal

Sort the scores. Fix score `i`, and put `lo` right after it and `hi` at the end. If the total is below the target, every pair with this `lo` and a smaller `hi` is even lower, so move `lo`. Otherwise move `hi`. Each fixed score costs one pass, so O(n^2) in total.

## Writing The Solution

Read the input, call `closestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-three-picks-near-targe-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: adding in 32-bit, or keeping the first total on a tie.

**Sorting lets one comparison throw away a whole row of pairs.**
