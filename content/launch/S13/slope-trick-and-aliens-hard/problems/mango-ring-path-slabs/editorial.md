## Problem

**Change the heights in a ring as little as possible so that every pair of neighbours fits its limit.**

```text
Input       Output
4           15
10 5 19 1
4 2 6 6
```

Slab 3 is far too high and slab 4 far too low. The heights 10, 8, 10, 4 fit all four limits and cost 0 + 3 + 9 + 3 = 15.

## Understand The Problem

- `gap[i]` joins slab `i` with the next one, and `gap[n]` joins slab `n` with slab 1.
- The new heights never need to leave the range of the present ones.

> **Note:** Without the last limit this is a plain row for two heaps.

## Coming Up With The Solution

### Example 1: a ring of three

Take heights 0, 6, 0 and all gaps 2. With slab 1 at 0, slab 2 may be 2: cost 4. With slab 1 at 1, slab 2 is 3 and slab 3 is 1: cost 1 + 3 + 1 = 5. So `cost(0) = 4`, `cost(1) = 5`, and the search stays at 0.

**Why this example?** It shows that the height of slab 1 decides everything after it.

### Brute force

Try every height of slab 1 with a table over all heights. With heights up to 10^9 this never ends.

### Optimal

Fix slab 1 at `v`. The ring becomes a row that starts and ends at `v`. Two heaps hold the bend points; at the start `n + 1` of them stand at `v` on each side, as a wall. At the end, read the function at `v`: its lowest value plus the distance to each bend point on the wrong side. All costs and limits are convex together, so the least cost is convex in `v`, and a binary search on two neighbouring values finds the best one.

## Writing The Solution

Read the input, call `ringCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-ring-path-slabs-run]]

The time complexity is O(n log n log H), H is the largest height and the extra space is O(n).

Common mistake: taking the lowest value at the end. It belongs to some height of slab `n + 1`, not to `v`.

**A minimum over some variables of a convex function is still convex, so a ring costs only one more search.**
