## Problem

**Print the flow that comes out after passing every gate of a route in order, while gates can be changed.**

```text
Input        Output
5 5          6
1 1 2 2      12
-2 0 100     9
5 0 8        11
0 4 100
-3 0 100
10 0 12
2 5 3 10
2 3 5 10
1 2 1 0 50
2 1 2 10
2 5 5 1
```

From 5 to 3 the gates are 5, 2, 1, 3, and the flow goes 10, 12, 8, 6, 6. Reversing the route gives a different result, 12.

## Understand The Problem

- A gate first adds, then tops up to `low`, then cuts to `high`.
- Both end gates are on the route.
- The route from `u` to `v` is not the same as from `v` to `u`.

> **Note:** Spilling or topping up loses information, so you cannot subtract one gate to undo it.

## Coming Up With The Solution

### Example 1: two gates that do not commute

Take gate A with add 10, range 0 to 12, and gate B with add -5, range 0 to 100. A flow of 4 through A then B gives 12, then 7. Through B then A it gives 0, then 10. Together, A then B is the gate with add 5, low 0 and high 7.

**Why this example?** The combined gate shows that A's limits move by B's add, and that order changes the result.

### Brute force

Walk the route and apply each gate. A route can have 20000 gates and there are 20000 queries.

### Optimal

A gate is the function that shifts by add and then clamps to low and high. Doing f first and g after is again such a function: its add is the sum, its low is g applied to f's low, and its high is g applied to f's high. This works even when the two ranges do not touch. So a segment tree can store the combined gate of each block. Number gates by heavy chains. Every node keeps the left-to-right combination for travel downward and the right-to-left one for travel upward. For a query, take the chain blocks in travel order and pass x through their segment tree nodes. You never need to combine more than that.

## Writing The Solution

Read the input, call `throughGates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flow-through-every-sluice-gate-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: storing only one direction, or intersecting ranges when combining.

**If two operations combine into one of the same kind, a segment tree on heavy chains can hold them, in both directions.**
