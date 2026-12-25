## Problem

**For two points, count the sides of a convex polygon seen by at least one and by both.**

```text
Input       Output
4 4         3 0
0 0         2 2
4 0         0 0
4 4         4 0
0 4
6 2 -1 -1
6 6 5 5
2 2 4 0
6 6 -2 -2
```

In sample 1 the first night the lamp at the right sees 1 wall and the lamp below the left corner sees 2 others, so the counts are 3 and 0.

## Understand The Problem

- A wall is lit when the lamp is strictly beyond its line.
- The two lamps are judged separately, then combined.
- A lamp that is not outside lights nothing.

> **Note:** The lit walls of one lamp follow one another around the yard.

## Coming Up With The Solution

### Example 1: a lamp far away beside a hexagon

Take a hexagon and a lamp far to the east. It lights walls 2, 3 and 4 in a row. Another lamp far to the north lights walls 4 and 5. Together that is 2, 3, 4, 5, and only wall 4 is shared.

**Why this example?** The two stretches overlap in part, which is the case that needs care.

### Brute force

Test every wall for both lamps. With 20000 walls and 10000 nights this is 400 million tests.

### Optimal

Take a point inside the yard. The ray from it towards the lamp crosses a lit wall, if the lamp is outside. The ray the other way crosses a dark wall. Between them the walls change from dark to lit exactly once in each direction, so binary search finds both ends. Then intersect two circular stretches, remembering the part that wraps around.

## Writing The Solution

Read the input, call `litSides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-watch-lamps-kiln-yard-wall-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: intersecting the stretches as plain intervals and losing the wrapped part.

**From outside, a convex shape shows one unbroken chain of sides.**
