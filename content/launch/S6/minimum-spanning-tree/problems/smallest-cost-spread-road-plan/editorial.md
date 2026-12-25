## Problem

**Connect all villages so that the costs used are as close together as possible, then as cheap as possible.**

```text
Input   Output
4 5     2 15
1 2 1
2 3 5
3 4 6
1 4 7
1 3 4
```

The usual cheapest plan takes costs 1, 4 and 6 and has spread 5. Skipping the road of cost 1 gives costs 4, 5, 6 with spread 2 and total 15.

## Understand The Problem

- Only the roads actually chosen decide the spread.
- A smaller spread always beats a smaller total.
- `-1` means not even all roads connect the villages.

> **Note:** The cheapest plan of all is often not the most even one.

## Coming Up With The Solution

### Example 1: one odd cheap road

Take 3 villages with roads 1-2 cost 1, 1-3 cost 10 and 2-3 cost 11. From cost 1 the plan is 1 and 10: spread 9, total 11. From cost 10 the plan is 10 and 11: spread 1, total 21. The answer is spread 1, total 21.

**Why this example?** The answer costs more in total, yet it is correct because the spread comes first.

### Brute force

Try every pair of costs as a window and build a plan inside it: O(m³), over a billion steps at the limits.

### Optimal

Suppose the cheapest road of the plan has cost `L`. Only roads of cost at least `L` may be used. The cheapest-first greedy on them connects all villages with the smallest possible largest cost, and it is also the cheapest such plan. So sort once and try every distinct `L`, running a fresh disjoint set forward. Stop a run early when its spread already exceeds the best one.

## Writing The Solution

Read the input, call `evenPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-cost-spread-road-plan-run]]

The time complexity is O(m²) and the extra space is O(n + m).

Common mistake: returning the spread of the ordinary cheapest plan.

**Fix the smallest edge; the greedy then finds the best largest one.**
