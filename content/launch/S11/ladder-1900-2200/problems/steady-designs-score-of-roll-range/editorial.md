## Problem

**For each part `l..r`, find the largest `s` such that `s` designs appear at least `s` times each.**

```text
Input       Output
5 2         2
5 5 2 2 5   1
1 4
3 5
```

Rolls 1 to 4 are 5 5 2 2: two designs with two rolls each, so the score is 2. Rolls 3 to 5 are 2 2 5: only design 2 appears twice.

## Understand The Problem

- Only the counts of designs matter, not their numbers or the order inside the part.
- A part with one design only has score 1.
- The score is never more than the square root of the length.

> **Note:** The score cannot be built from the scores of two halves, so a segment tree does not help directly.

## Coming Up With The Solution

### Example 1: a small slide

Let the part hold counts 3, 3 and 2: the score is 2. Add one roll of the third design: the counts are 3, 3, 3, and the score becomes 3. Remove one roll of the first: the counts are 2, 3, 3, so only two designs reach 3 and the score is 2 again.

**Why this example?** It shows that one roll changes the score by at most one.

### Brute force

Count every part from the start and sort the counts. That is over a billion steps.

### Optimal

Keep `count[design]` and `at[k]`, the number of designs with at least `k` rolls. Adding a roll raises one count to `t` and only `at[t]` grows, so the score can rise only to `score + 1`, and only when `t` equals that. Removing works the same way downwards. Each change costs O(1). Sort the questions by the block of `l`, then by `r`, and move the ends. In total the ends move about `n·√q` steps.

## Writing The Solution

Read the input, call `steadyScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:steady-designs-score-of-roll-r-run]]

The time complexity is O((n + q) · √q) and the extra space is O(n + q).

Common mistake: searching for the score again from the top after every question, or forgetting to lower it.

**When a value can move by only one step, keep it and adjust it instead of computing it again.**
