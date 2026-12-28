## Problem

**Rate the saved versions round by round and say who is the champion after each round.**

```text
Input      Output
1          1000.575011 1010.000000 999.424989
3 2 20 8   1 1
1 1
1 0 2
2 0 0
```

Version 1 beats version 0 and stands 20 points above it, more than the gate of 8. Version 2 joins at 1010 and loses to version 0, so it does not take over.

## Understand The Problem

- A new version starts at the champion's rating of that moment, not at 1000.
- Every game of a round reads the ratings from the start of the round.
- The gate compares both ratings after the round.

> **Note:** The gate protects the training. A new version that won two lucky games should not become the teacher of all later ones.

## Coming Up With The Solution

### Example 1: one night with three games

K is 20 and all stand at 1000, so 0.5 is expected everywhere. Version 1 beats version 0 twice and draws once. Its changes are 10, 10 and 0. It ends at 1020 and version 0 at 980: a gap of 40.

**Why this example?** The second win must count as much as the first, though the same two versions stand in both rows.

### Brute force

Copy the ratings for every round and go through the games in a Python loop. It is right, and fast enough for 50,000 games; with arrays a round takes only a few lines.

### Optimal

Read the old ratings of both sides as two arrays and get the expected scores in one formula. The change of each game is `K * (s - E)`. Add the changes per version with a weighted count, once for `a` and once for `b` with a minus sign. Then check the gate with the new ratings.

## Writing The Solution

Read the input, call `climb_ladder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + V^2) and the extra space is O(n + V).

Common mistake: Writing `R[a] += change`. NumPy reads `R[a]` once, so of five games of one version only one survives.

**Freeze the ratings, collect all the changes, then add every one of them.**
