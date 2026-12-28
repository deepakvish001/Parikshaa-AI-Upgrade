## Problem

**Which rows of the log have nothing left to win after them, and what are the scores then?**

```text
Input             Output
1                 2.000000 1.500000
3 2 3 2 0.5 0.5   0.000000 7.500000
0 0 1 1 0         0.000000 0.000000
1 1 10 0 1
0 1 2 2 2
```

The round that reaches home aims at exactly 10 in both readings, so its score goes 5, then 7.5, and can never pass 10.

## Understand The Problem

- After `flag = 1` the written square belongs to another round.
- After `flag = 2` the written square is the one where the leader really stands.
- The best score of a square may be negative.

> **Note:** The broken program looked for home by its number, the last square. This log gives home no number, so the test never saw an end, and each new round added its value to the one before.

## Coming Up With The Solution

### Example 1: a two-square board, alpha 1, gamma 0.5

The log is (1, 0, 8, 0, 1), then (0, 0, 2, 1, 2). Reading 1: square 1 gets 8. Square 0 was stopped by the bell on square 1, so it gets 2 + 0.5 · 8 = 6. Reading 2 changes nothing: 8 and 6. The broken program gives square 0 only 2, and in reading 2 it gives 8 + 0.5 · 2 = 9 to square 1.

**Why this example?** It has one true end and one interruption, and the two need opposite treatment.

### Brute force

Write a branch for each flag from its meaning. The work is one small step for each row and reading.

### Optimal

Ask only whether the round is over. If `flag == 1`, the target is `r`. For flags 0 and 2 it is `r` plus `gamma` times the best score in row `z`. Drop the check of the square's number completely.

## Writing The Solution

Read the input, call `scores_from_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · passes · A) and the extra space is O(S A).

Common mistake: Stopping at every flag that is not 0. The climb is gone and the test looks repaired, but squares where practice often ran out of time now look worse than they are.

**An interruption is not an end.**
