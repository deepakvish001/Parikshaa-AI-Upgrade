## Problem

**Find the fewest steps after which Pintu holds every key of the yard, or `-1`.**

```text
Input     Output
1 7       6
@.a.A.b
```

He walks right, takes `a`, uses it on gate `A` and reaches `b` after 6 steps.

## Understand The Problem

- A gate is a wall until Pintu holds its key.
- Picking up a key costs no extra step.
- Keys are at most 6, so the pocket is one of 64 masks.

> **Note:** Pintu may return to a cell later with more keys, and then he can do new things from there.

## Coming Up With The Solution

### Example 1: a key behind the start

Take the row `a@.A`. Pintu steps left and has `a` after 1 step. He needs no gate. Now take `b.@Aa`. He goes right to `a`, but gate `A` is between. Since `a` itself lies beyond `A`, the answer is `-1`.

**Why this example?** It shows that a gate can lock the very key that opens it.

### Brute force

Try each order of the keys and walk between them with a BFS. With 6 keys that is 720 orders of many BFS walks, correct but wasteful.

### Optimal

Run one BFS over states `(cell, keys)`. Moving onto a key sets its bit. Moving onto a gate is allowed only if the bit is set. Mark states, not cells, as visited. The first state with all bits gives the answer, because BFS visits states in order of distance. There are at most `80 * 80 * 64` states.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-railway-yard-all-keys-run]]

The time complexity is O(r · c · 2^k) and the extra space is O(r · c · 2^k).

Common mistake: marking only the cell as visited, so the walk back after taking a key is forbidden.

**When what you hold changes what you can do, put it into the BFS state.**
