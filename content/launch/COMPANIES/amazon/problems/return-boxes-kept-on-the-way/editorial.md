## Problem

**Find the total van distance and the boxes that do not fit at depot 1.**

```text
Input     Output
4 3       19 6
1 2 2
5 2 4
1 2 6 1
2 1 0 5
```

Depot 3 has 6 boxes and no room, so it sends 6 in 2 vans over 2 km, which is 4 km. Depot 4 keeps its 1 box. Depot 2 has 2 own and 6 received boxes, keeps 1 and sends 7 in 3 vans over 5 km. Depot 1 then has 1 + 7 = 8, keeps 2 and leaves 6 outside.

## Understand The Problem

- `parent[i]` and `dist[i]` describe the single road from depot `i` upwards.
- `room[i]` can only hold boxes that are at depot `i`: its own and those from below.
- Vans are counted per road, after all boxes for that road are together.

> **Note:** The depot numbers give no order, so the order must come from the tree itself.

## Coming Up With The Solution

### Example 1: an empty shelf on the wrong branch

Depot 1 has two children. Child 2 has 9 boxes and no room. Child 3 has no box and room for 100. With `k = 2` and roads of 3 km, child 2 sends 9 boxes in 5 vans, which is 15 km. The room at child 3 changes nothing.

**Why this example?** A solution that subtracts all room of a subtree from all its boxes would say that nothing moves.

### Brute force

For each depot, visit its whole subtree again to learn what it sends. In one long chain of 40000 depots this is about 800 million steps.

### Optimal

What a depot sends depends only on its children. List the depots from depot 1 downwards and read the list backwards. Each depot computes `up = max(0, have + received - room)`, adds `ceil(up / k) · dist` to the answer and adds `up` to what its parent received. At depot 1, `up` is the second answer. Every depot is visited twice.

## Writing The Solution

Read the input, call `moveReturns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:return-boxes-kept-on-the-way-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting `up` become negative. A negative number would take boxes away from the parent, as if empty shelves could travel up.

**Carry up only what really moves, and cut it at zero at every node.**
