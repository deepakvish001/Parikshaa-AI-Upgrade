## Problem

**Find the level that comes out after a signal passes a range of boxes, while boxes change.**

```text
Input       Output
4 3         6
3 -5 2 -1   10
0 4 1 10
2 1 3 2
1 2 -1 0
2 1 4 2
```

From level 2, box 1 gives 5, box 2 gives max(0, 4) = 4, and box 3 gives 6.

## Understand The Problem

- A box adds its shift and then keeps the level at least at its floor.
- The boxes of a question are passed in order from `l` to `r`.
- Questions start with their own level `v`.

> **Note:** The order of the boxes matters. A shift of 10 and then -10 is not the same as the other way round when floors are present.

## Coming Up With The Solution

### Example 1: two boxes

Take box A with shift 3 and floor 10, and box B with shift -4 and floor 5. A gives max(v + 3, 10). B then gives max(that - 4, 5) = max(v - 1, 6, 5). So the pair is one box with shift -1 and floor 6. Check v = 0: A gives 10, B gives 6.

**Why this example?** It shows that the joined floor is the old floor after the second shift, compared with the second floor.

### Brute force

Pass the signal box by box. With 20000 boxes and 20000 questions this is 400 million steps.

### Optimal

Box one after box two is again a box. From `max(max(v + a, b) + c, d)` we get shift `a + c` and floor `max(b + c, d)`. This join can be done in any grouping, so it fits a segment tree. Each leaf is one box and each node is the joined box of its block. For a question, apply the covering nodes to `v` from left to right; a change rebuilds one path. The levels can pass 32 bits.

## Writing The Solution

Read the input, call `outputLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stabiliser-chain-output-level-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: using `max(b, d)` as the joined floor. The first floor is still moved by the second shift.

**If a family of functions stays the same family when composed, a segment tree can hold them.**
