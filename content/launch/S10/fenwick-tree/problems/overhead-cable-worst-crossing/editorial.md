## Problem

**Find the cable that crosses the most others, and the crossing pairs left after removing it.**

```text
Input   Output
4       1 2 1
1 5
3 8
4 9
5 7
```

Cables (1,5), (3,8) and (4,9) cross each other pairwise, so each of the first three crosses 2 cables. Cable 1 wins the tie, and only the pair of cables 2 and 3 remains.

## Understand The Problem

- Crossing means the ends alternate along the road.
- Sharing a pole is not crossing, and nesting is not crossing.
- Each crossing pair counts once in the total, but once for each of its two cables.

> **Note:** Every cable needs its own count, so counting the total alone is not enough.

## Coming Up With The Solution

### Example 1: three cables

Take (2,6), (4,9) and (7,8). The first two cross because 2 < 4 < 6 < 9. The third lies inside the second and starts after the first ends. So there is one crossing pair.

**Why this example?** It shows crossing, nesting and being apart in one small case.

### Brute force

Check every pair with the inequalities. With 50000 cables that is about 1.25 billion pairs.

### Optimal

For cable `(a, b)` count cables `(c, d)` with `a < c < b` and `d > b`. Process cables by `b` from large to small, and store the left end `c` in a Fenwick tree after its group is queried. Then the query is the number of stored ends strictly between `a` and `b`. The other kind, `c < a < d < b`, becomes the same kind if the road is reversed, so run the same sweep again. Add both, pick the maximum, and subtract it from half the sum.

## Writing The Solution

Read the input, call `worstCable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:overhead-cable-worst-crossing-run]]

The time complexity is O((n + L) log L), L is the largest pole number and the extra space is O(n + L).

Common mistake: storing a cable before querying the others with the same right end. Then they look crossing.

**Count one side with a sweep, and get the other side by mirroring.**
