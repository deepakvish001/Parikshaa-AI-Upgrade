## Problem

**For several right sides, find the best vector in reach after a few rounds, without ever storing the big square table.**

```text
Input             Output
1                 0.333333333 0.000000000 0.333333333
2 2 3 1 0.001 1   0.000000000 0.000000000 0.000000000
1 0               0.400000000 0.200000000 0.447213595
1 2
1 0
0 0
2 1
```

One round gives only multiples of $b$. The best multiple is $b^\top b / b^\top M b$, which is 1 / 3 for the first place and 0.2 for the third.

## Understand The Problem

- The left-over $b - M w$ is the downhill direction of $f$ at $w$.
- The goal is measured against the length of that place's own $b$.
- A place with $b = 0$ passes the goal at $j = 0$, so it never divides 0 by 0.

> **Note:** Walking along the left-over alone looks natural, but each step spoils a part of the earlier ones. After two rounds it is already worse than the best in reach.

## Coming Up With The Solution

### Example 1: two gauges, two rounds

Let $M$ be diagonal with 1 and 3, and $b = (1, 1)$. Round 1: step 2 / 4 = 0.5, $w = (0.5, 0.5)$, left-over (0.5, -0.5). Its square sum is 0.5 against 2, so the next direction is (0.5, -0.5) + 0.25 (1, 1) = (0.75, -0.25). The step is 0.5 / 0.75 = 2 / 3 and $w = (1, 1/3)$, which is exact.

**Why this example?** Two unknowns, two rounds, and the second direction is not the left-over.

### Brute force

Keep all allowed vectors, make them perpendicular and solve a small system in each round. That is right, but it stores one long vector per round and per place.

### Optimal

If each direction $p$ satisfies $p^\top M q = 0$ for all older directions $q$, an old step length never needs a change. The left-over is already perpendicular to all older ones, so only the last direction has to be corrected, with one number. Every round costs `X @ P` and `X.T @` the result. Do all running columns together with one number per column.

## Writing The Solution

Read the input, call `best_in_reach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * n * d * k) and the extra space is O(n * d + d * k).

Common mistake: One step length for the whole table of places. Each column is a problem of its own and needs its own step.

**To solve with a matrix you only need to be able to multiply by it.**
