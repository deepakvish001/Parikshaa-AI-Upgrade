## Problem

**Find the largest sum of scores along a chain of linked films, and count the chains that reach it.**

```text
Input     Output
4 4       7 4
0 5 5 2
1 2
1 3
2 4
3 4
```

Film 1 scores 0, so the plans 2-4 and 1-2-4 have the same value 7, and so do 3-4 and 1-3-4. That makes 4.

## Understand The Problem

- A link is one-way and the links have no circle.
- A plan can be a single film.
- Two plans are different when their lists of films are different.

> **Note:** Zero scores are what make counting tricky: adding a zero film in front gives a new plan with the same value.

## Coming Up With The Solution

### Example 1: a negative start

Take scores -3, 4, 4 with links 1 2 and 2 3. Film 2 does not take film 1, because -3 is worse than starting fresh. Film 3 takes film 2 and reaches 8. Only one plan has value 8: films 2 and 3.

**Why this example?** It shows that a plan may start in the middle of the links, and that a bad beginning is dropped.

### Brute force

List every plan from every film and keep the best value with its count. A ladder of films has two choices at every step, so the number of plans doubles again and again.

### Optimal

For each film keep `before`, the best value that can be brought in front of it, and `ways`, the number of ways to get it. At the start this is 0 in 1 way, which means starting fresh. In topological order, offer `before + score` to every linked film: a larger value replaces, an equal value adds its ways. At the end each film's best plan is `before + score`; take the largest and add the ways of all films that have it.

## Writing The Solution

Read the input, call `bestPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-best-film-chain-count-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: starting `ways` at 0 or losing the fresh start when the incoming value is also 0.

**Starting fresh is just one more predecessor with value 0 and one way.**
