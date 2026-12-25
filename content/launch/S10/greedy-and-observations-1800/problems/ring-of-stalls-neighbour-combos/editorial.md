## Problem

**Make as many neighbour combos as possible around the ring.**

```text
Input         Output
4             23
10 12 13 11
```

46 crates allow at most 23 combos, and the pairs can reach that number.

## Understand The Problem

- A crate is used once.
- Stall n and stall 1 are also neighbours.
- Only the number of combos is asked.

> **Note:** In a row the greedy is safe because the end stall has only one neighbour.

## Coming Up With The Solution

### Example 1: a triangle of equal stalls

Three stalls with 2 crates each give 3 combos, one for every pair. Starting at stall 1 and giving pair (1,2) both crates leaves stall 3 alone and gives only 2. So the closing pair needs exactly 1.

**Why this example?** It shows that neither none nor all is right for the closing pair.

### Brute force

Try every number for every pair. With counts up to a billion this cannot run.

### Optimal

Let t be the number of combos on the pair (n, 1). Remove t crates from stalls 1 and n, and a row is left. In a row, the first stall can only pair with the second, so give that pair as much as possible and move on. So `total(t)` takes one pass. The best value of a row, as a linear program, is concave in the crate counts, and here the answer is always whole. So `total(t)` rises and then falls. Binary search for the first t where `total(t + 1)` is not larger than `total(t)`.

## Writing The Solution

Read the input, call `mostCombos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-of-stalls-neighbour-combo-run]]

The time complexity is O(n log V), V is the largest count and the extra space is O(n).

Common mistake: walking the ring once from stall 1 and closing it with whatever is left.

**Cut the ring by guessing one edge, then study how the answer changes with the guess.**
