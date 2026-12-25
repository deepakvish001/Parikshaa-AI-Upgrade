## Problem

**Choose an integer opening from 0 to K for each valve so that all pair rules hold, or report that none exist.**

```text
Input      Output
3 3 3      YES
2 1 2 5    2 3 0
1 1 3 3
3 1 2 -1
```

The sum rule and the strict order leave only 2 and 3 for the first two valves, and the third must be small.

## Understand The Problem

- Rules mix sums and differences, so shortest paths on differences alone are not enough.
- K is at most 100, so each valve has few possible values.
- A rule may name the same valve twice.

> **Note:** Any valid setting is accepted.

## Coming Up With The Solution

### Example 1: why ranges are not enough

Take t1 + t2 = 3 with both between 0 and 3, and t1 = t2. The ranges of both stay 0 to 3 whatever you narrow, yet 2·t1 = 3 has no integer answer.

**Why this example?** It shows that rules can fail only together.

### Brute force

Try openings valve by valve. With 200 valves and 101 values each, this is hopeless.

### Optimal

Make a boolean "t_i ≥ k" for every level. These must be ordered: level k+1 implies level k. Level 0 is true and level K+1 is false. A sum limit says: if t_u ≥ k then t_v is not at least c−k+1. A sum demand says: if t_u is at most k then t_v ≥ c−k. A difference says: if t_u ≥ k then t_v ≥ k−c. All are clauses of two literals. Build the implication graph, find strongly connected components, and fail if a variable and its opposite share one. Otherwise each opening is the highest true level.

## Writing The Solution

Read the input, call `valveSettings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:valve-openings-under-pair-rule-run]]

The time complexity is O((n + m) · K) and the extra space is O((n + m) · K).

Common mistake: Forgetting the ordering clauses, or forgetting one of the two implications of a clause.

**A small integer can be a row of yes or no thresholds, and 2-SAT can then handle sums.**
