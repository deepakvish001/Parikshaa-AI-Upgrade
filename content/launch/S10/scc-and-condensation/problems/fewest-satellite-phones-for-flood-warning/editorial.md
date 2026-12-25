## Problem

**Buy phones of the smallest total cost so that every village gets the warning, and report how many.**

```text
Input         Output
6 5           2 7
8 3 1 4 7 2
0 0 0 0 1 0
1 2
2 1
2 3
4 3
5 6
```

The groups are {1,2}, {3}, {4}, {5} and {6}. Groups {3} and {6} are warned through relays. Group {5} has a radio. Only {1,2} and {4} need a phone, costing 3 and 4.

## Understand The Problem

- A relay is one-way, so `u` warning `v` says nothing about `v` warning `u`.
- A radio and a phone do the same job: they start the warning at that village.
- Costs are positive, so no plan ever buys two phones where one does the work.

> **Note:** The total can reach 4·10^10, so keep it in a 64-bit number.

## Coming Up With The Solution

### Example 1: a loop with a tail

Villages 1 and 2 relay to each other, and 2 relays to 3, with costs 6, 4, 1 and no radio. The groups are {1,2} and {3}. Group {3} is warned by the first group, so it needs nothing although it is the cheapest. One phone at village 2 costs 4.

**Why this example?** The cheapest village of all is useless here, which kills the greedy that buys cheap phones first.

### Brute force

Try all sets of villages and spread the warning from each. With 40000 villages there are 2^40000 sets. Even a search from every village is about 10^9 steps.

### Optimal

Villages that can warn each other form a strongly connected group, and a warning that reaches one of them reaches all. Shrink each group to one point; the result has no cycles. A point with an incoming edge is warned by an earlier point, and going back along incoming edges always ends at a point with none. So only those starting points matter. A starting point with a radio is done. Every other starting point needs one phone, at its cheapest village. Tarjan's method with its own stack finds the groups without deep recursion.

## Writing The Solution

Read the input, call `warningPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-satellite-phones-for-fl-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: treating every village with no incoming relay as a start. A whole loop with no relay from outside is a start too.

**In a one-way network, only the groups with nothing coming in have to be fed by hand.**
