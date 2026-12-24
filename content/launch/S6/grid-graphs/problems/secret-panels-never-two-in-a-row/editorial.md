## Problem

**Find the fewest steps to the exit with at most k wall entries and never two walls in a row.**

```text
Input   Output
1 4 1   3
S#.E
```

The only wall sits between the start and the exit, so one panel lets the guard walk straight: 3 steps.

## Understand The Problem

- `k` counts every step that ends in a wall.
- Two wall tiles can never be crossed one after the other.
- With `k = 0` this is a plain walk on the floor.

> **Note:** A state with fewer panels used is better, but it must still be stored separately.

## Coming Up With The Solution

### Example 1: a thick wall and a thin one

Take the row `S##.#E` with `k = 3`. From `S` the guard enters the first wall, but the next tile is a wall too, so he cannot go on. A row cannot go around, so the answer is -1.

**Why this example?** Spare panels do not help against two walls in a row.

### Brute force

Improve every state from its neighbours over and over until nothing changes. A way of 20000 steps needs about 20000 rounds.

### Optimal

Make the state (tile, panels used), at most 2 · 10^4 times 11 of them. Run a breadth first search. A move into a wall is allowed only if the current tile is not a wall and the used count is below `k`, and it adds 1. The first time the exit comes out of the queue gives the answer.

## Writing The Solution

Read the input, call `shortestSneak`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:secret-panels-never-two-in-a-r-run]]

The time complexity is O(n · m · k) and the extra space is O(n · m · k).

Common mistake: keeping one visited flag per tile, which throws away a later arrival that still has panels left.

**A budget becomes part of the state, and extra rules become checks on the move.**
