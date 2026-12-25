## Problem

**Count the ways to choose each evening's actors so that every need is met and nobody comes twice in a row.**

```text
Input   Output
3 3     2
1 1 2
2 1 1
```

The actor with two evenings cannot use evenings 1 and 2 or 2 and 3 together, so it takes 1 and 3. Only the order of the other two actors is left to choose.

## Understand The Problem

- `size[j]` actors are chosen as a set, so their order in an evening does not count.
- Every actor ends with exactly `need[i]` evenings, so both sums must be equal.
- The rest rule looks only one evening back.

> **Note:** Keeping one number for each actor gives about 4^30 states. Actors are different, but their names do not change the number of ways forward.

## Coming Up With The Solution

### Example 1: two groups

Four actors each need two evenings and the first evening takes 2: choose 2 of 4 in 6 ways. Now two actors need one evening and rest, and two need two. The next evening can only use those two.

**Why this example?** It shows that the actors who just came have moved to a smaller group and must be left out there.

### Brute force

Try each set of actors evening after evening and remember every actor's need. The states grow as 4^n.

### Optimal

Keep `c1`, `c2`, `c3`, the actors still needing 1, 2, 3 evenings, and `p`, `q`, how many of the first two groups came last evening. For size `d` choose `a1 + a2 + a3 = d` with `a1 ≤ c1 - p` and `a2 ≤ c2 - q`. Multiply by `C(c3, a3) · C(c2 - q, a2) · C(c1 - p, a1)`. The next resting numbers are `p = a2` and `q = a3`. Since the needs left are known from the evening, `c2` and `c3` fix `c1`.

## Writing The Solution

Read the input, call `countTimetables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rehearsal-timetables-no-back-t-run]]

The time complexity is O(m · n² · 10 · 10) and the extra space is O(n²).

Common mistake: subtracting yesterday's actors from the wrong group. They moved down by one before today.

**Keep counts of people with the same future, and remember the ones who must rest inside those counts.**
