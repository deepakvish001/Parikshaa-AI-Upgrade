## Problem

**Find the fewest sacks whose weighted average is exactly the wanted pair, or say that none exists.**

```text
Input   Output
4 2 2   3
0 0
5 1
1 5
6 2
```

Seen from (2, 2), the four sacks point in four different directions. No two are opposite, so two sacks are not enough. The directions go all the way round, so three are enough.

## Understand The Problem

- A sack is a point, and a blend is a weighted average of points.
- One sack works only if it equals the wanted point.
- All possible blends form the area inside the outer fence of the points.

> **Note:** Three sacks are always enough when a blend is possible, because any such area splits into triangles.

## Coming Up With The Solution

### Example 1: a pair across the middle

Take the wanted point (5, 5) with sacks (0, 0), (10, 0), (10, 10), (0, 10) and (6, 6). The directions to (0, 0) and to (6, 6) are exactly opposite, so two sacks work, although that pair is not a side of the fence.

**Why this example?** It shows that looking only at the sides of the fence is not enough.

### Brute force

Try all sacks, all pairs and all triples with exact tests. For 40000 sacks there are far too many triples.

### Optimal

Move the wanted point to the origin. Keep every direction once. A zero vector gives 1. A direction whose exact opposite is also present gives 2. Otherwise sort the directions by angle with cross products. If some step from one direction to the next is 180 degrees or more, all sacks are on one side and the answer is -1. If every step is smaller, the origin is inside and the answer is 3.

## Writing The Solution

Read the input, call `fewestSacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:potter-blend-target-fewest-sac-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using floating angles. Two directions can differ by less than the rounding error and still not be opposite.

**Three points are always enough in a plane; decide between one, two and three by looking from the target.**
