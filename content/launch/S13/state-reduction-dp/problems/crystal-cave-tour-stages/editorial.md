## Problem

**Cut the path into stages whose numbers never fall, and earn the most from the stalls at their ends.**

```text
Input     Output
4         12
2 1 4 5
5 3 6 1
```

Stages 2, then 1 and 4 together, then 5 have the numbers 2, 5, 5. They earn 5 + 6 + 1 = 12.

## Understand The Problem

- A stage's number is the OR of its metres.
- The rule compares neighbouring stages only.
- The stall at metre `n` always earns.

> **Note:** More money now can mean a larger last number, and that can cost more later.

## Coming Up With The Solution

### Example 1: money against freedom

Take crystals 2, 1, 4, 4 with sales 5, 3, 6, 1. The richest way to end at metre 3 is [2] and [1, 4], with 11 and the number 5. But then metre 4 with number 4 is too small. The plan [2, 1], [4], [4] has only 9 at metre 3, and 10 at the end. That is the best.

**Why this example?** One best plan for each metre is not enough.

### Brute force

Try every start for every end. That is about 2.5 · 10^9 pairs.

### Optimal

Fix the end `i` and move the start left. The number only gains bits, so it takes at most 13 values. The state is `(i, number)`, under a million in all. The cuts that give one number form a block `low..high`. Now take the states by number, then by `i`. `best[i]` holds only plans with a number that is small enough, so a state needs the maximum of `best[low..high]`. For the same number and the same `low`, `high` only grows as `i` grows. A running maximum is enough, and each step of it belongs to a pair (start, number), so the total is linear in the states.

## Writing The Solution

Read the input, call `bestTour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystal-cave-tour-stages-run]]

The time complexity is O(n · B), B is the number of kinds and the extra space is O(n · B).

Common mistake: keeping only the richest plan for each metre.

**Sort the states by the thing the rule compares, and the rule disappears.**
