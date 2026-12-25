## Problem

**Find the average and the variance of the total shooting time.**

```text
Input      Output
4 4        15 9
2 4 10 6
1 2 1
1 3 1
2 4 1
3 4 1
```

Scene 4 is the end. Scenes 2 and 3 lead only there, so their remaining times are fixed at 10 and 16. Scene 1 adds 2 and picks one of them, so the time is 12 or 18, with average 15 and variance 9.

## Understand The Problem

- A follow-up `a b w` is chosen among all follow-ups of `a` in proportion to `w`.
- `T` counts the minutes of every scene that is shot, ends included.
- The variance measures the spread around the average; it is 0 when only one total is possible.

> **Note:** The graph has no cycle, but the labels are mixed up. First find an order in which every follow-up goes forward.

## Coming Up With The Solution

### Example 1: two branches with different lengths

Scene 1 takes 4 minutes and leads to scene 2 (1 minute) or scene 3 (7 minutes) with weights 2 and 1, and both lead to scene 4 (0 minutes). The totals are 5 with probability 2/3 and 11 with probability 1/3. The average is 7. The squares average 25 times 2/3 plus 121 times 1/3, which is 57, and 57 minus 49 is 8.

**Why this example?** The weights are unequal, so a plain average of the two branches would be wrong.

### Brute force

Follow every possible order of scenes and add up the results. A chain of small forks has about 2 to the power 10000 orders.

### Optimal

Let `R(v)` be the time from scene `v` to the end. The next choice does not depend on the past, so `E[R(v)] = t + sum p E[R(u)]`. Opening the square `(t + R(u))^2` gives `E[R(v)^2] = t^2 + 2 t sum p E[R(u)] + sum p E[R(u)^2]`. Both follow from the fact that averages add. Fill the values in reverse topological order with inverses modulo the prime. The variance is `E[R(1)^2] - E[R(1)]^2`.

## Writing The Solution

Read the input, call `shootStats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shooting-plan-mean-varia-run]]

The time complexity is O(n log P + m) and the extra space is O(n + m).

Common mistake: adding up only the children's variances. The difference between the children's averages is part of the spread too.

**For a variance, carry the average of the square along with the average.**
