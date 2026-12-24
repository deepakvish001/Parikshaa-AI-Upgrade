## Problem

**Build the repair plan, then for each tanker report the highest cost on its route and how often it occurs.**

```text
Input   Output
5 5 4   7 2
1 2 4   7 1
2 3 7   4 1
3 4 7   7 2
1 4 7
4 5 2
1 4
5 3
1 2
5 1
```

The plan is the line 1-2-3-4-5 with costs 4, 7, 7, 2. The route 1 to 4 holds two roads of cost 7. The route 5 to 3 holds costs 2 and 7, so 7 appears once.

## Understand The Problem

- The plan is fixed by the cost order and the road numbers.
- Routes use only plan roads, even if a cheaper-looking direct road exists.
- A tanker with `a = b` gets `0 0`.

> **Note:** With equal costs, a different tie rule can give a different tree and different counts.

## Coming Up With The Solution

### Example 1: a line with two equal peaks

Take a route with costs 5, 2, 5, 3. The maximum is 5 and it appears twice. Split it into (5, 2) giving (5, once) and (5, 3) giving (5, once). Joining equal maxima adds the counts: (5, twice).

**Why this example?** The counts must be added when the maxima tie, and this shows it.

### Brute force

For each tanker search the tree from `a` to `b`: O(n) per tanker, about 400 million steps in all.

### Optimal

Build the plan with a disjoint set; it is a tree. Root it at village 1 and store for every village the depth and, for each power of two, the ancestor that many roads up together with (maximum, count) of that stretch. A route goes up from both ends to their meeting point. Lift the deeper end, then both together, joining the pairs on the way. Each tanker needs about 30 joins.

## Writing The Solution

Read the input, call `routeWorst`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:worst-road-count-on-tanker-rou-run]]

The time complexity is O(m log m + (n + q) log n) and the extra space is O(n log n).

Common mistake: keeping only one count when two stretches have the same maximum.

**Any combine rule that joins two stretches can ride on binary lifting.**
