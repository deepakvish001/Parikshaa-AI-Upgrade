## Problem

**Answer walks on a tree where each chamber adds a number and the load stays between 0 and `c`, while numbers change.**

```text
Input       Output
4 10 4      10
4 -7 8 -2   7
1 2         8
2 3
2 4
2 1 3 5
2 3 1 5
1 2 -20
2 1 3 5
```

The same three chambers give 10 one way and 7 the other way, so the direction matters.

## Understand The Problem

- A chamber is the function `x → min(c, max(0, x + a))`.
- Clamping happens after every chamber, so a plain path sum is wrong.
- A walk goes up to the meeting chamber and then down.

> **Note:** The limits of a whole stretch are not simply 0 and c.

## Coming Up With The Solution

### Example 1: two chambers in both orders

Take `c = 10`, chambers with 8 and −5, load 6. In the order 8 then −5 the load is 10 and then 5. In the other order it is 1 and then 9.

**Why this example?** The same numbers give different loads, so every stretch needs both directions.

### Brute force

Walk each path chamber by chamber. With 25000 walks on a long path this is hundreds of millions of steps.

### Optimal

Applying one clamped add and then another is again a function `x → min(hi, max(lo, x + add))`. The new add is the sum, and the new limits are the old limits pushed through the second function. So a segment tree can hold the function of every stretch. Split the tree into heavy paths, so a walk has about `log n` stretches. Store each segment tree node downward and upward. Apply the stretches of the `u` side as you climb, and the stretches of the `v` side afterwards, from the top down. A change updates one leaf and the nodes above it.

## Writing The Solution

Read the input, call `foragerLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forager-load-on-comb-tree-walk-run]]

The time complexity is O((n + q · log n) · log n) and the extra space is O(n).

Common mistake: applying the stretches of the `v` side in the order you found them.

**When a path answer depends on order, store both directions and keep the pieces in order.**
