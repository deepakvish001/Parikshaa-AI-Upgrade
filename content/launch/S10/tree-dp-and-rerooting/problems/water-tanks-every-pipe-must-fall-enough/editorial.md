## Problem

**Move tanks as cheaply as possible so that every tank is at least its drop below its feeder.**

```text
Input   Output
3       4
5 9 2
1 2 1
1 2
0 1
```

Only the pipe from tank 1 to tank 2 is broken. Tank 1 is the cheaper end, so it rises by 4.

## Understand The Problem

- The drop is a minimum: a larger fall is fine.
- The cost of a tank is its weight times the metres it moves.
- Each tank has one feeder, so the pipes form a rooted tree.

> **Note:** Add to each height the drops on its route. Every rule then reads "child not above parent", and costs do not change.

## Coming Up With The Solution

### Example 1: a parent with two high children

Take a spring at 0 with weight 3 and two children at 10, each with weight 2, and no drops. Raising the spring by one metre costs 3 and saves 2 + 2 = 4. So it goes all the way to 10, for 30, not 40.

**Why this example?** Neither child alone is worth it; together they are.

### Brute force

A table of tank against candidate height has n² cells, about 2.5 billion.

### Optimal

f(x), the cost of a subtree with its top at x, is convex, and the parent may use any height up to its own, so only the falling part matters. Store its bends in a max-heap with their slope sizes. Summing children means merging heaps. Adding w times the distance from b pushes b with 2w. Now w of slope rises at the right end: remove it from the top, paying take times the distance from b. A leftist heap merges in log time.

## Writing The Solution

Read the input, call `tankCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-tanks-every-pipe-must-fa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: moving only the child, or one end of each pipe on its own.

**A convex cost on a tree is a bag of bend points that only needs merging.**
