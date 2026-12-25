## Problem

**Pick one of two hides for every snake so that no shelf and no power line is used twice.**

```text
Input     Output
3         YES
1 2 1 1   ABB
1 3 2 4
3 4 4 1
```

Snake 1 uses shelf 1 either way, which pushes snake 2 to B, then snake 3 to B, and snake 1 to line 2.

## Understand The Problem

- A hide uses one shelf and one power line.
- The same shelf number and line number are unrelated things.
- A snake's two hides may share a shelf or a line, or be the same.

> **Note:** One decision has two values and every rule forbids two decisions together, which is exactly 2-SAT.

## Coming Up With The Solution

### Example 1: one shelf wanted by three snakes

Choices x, y, z all use shelf 7. A helper s1 is true if x is used, so y is forbidden after it. A helper s2 is true if s1 or y is, so z is forbidden after it. That is five arrows and their mirrors, and no direct rule between x and z is needed.

**Why this example?** It shows how the chain remembers that the shelf is already taken.

### Brute force

Try all choices with backtracking. With 20000 snakes this can take 2 to the power 20000 tries.

### Optimal

Make one Boolean variable per snake. For each shelf and each line list the literals that use it. Along a list add one helper per literal, meaning some earlier one or this one is used: the literal implies the helper, the previous helper implies this helper and forbids this literal. Add every contrapositive. Find strongly connected components; a variable in the same component as its negation means NO, else take for each snake the literal whose component comes first in Tarjan's numbering.

## Writing The Solution

Read the input, call `placeSnakes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snakes-to-two-hides-shelf-powe-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing a clause for every pair on a crowded shelf, which is quadratic.

**At most one of many is a chain of helpers, not all the pairs.**
