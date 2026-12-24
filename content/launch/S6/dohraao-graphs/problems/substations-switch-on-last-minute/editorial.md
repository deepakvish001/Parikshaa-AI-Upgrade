## Problem

**Find the minute when all substations are on, or say that they never can be.**

```text
Input       Output
5 4         13
3 2 6 4 5
1 2
1 3
2 4
3 4
```

Substation 4 waits for 2, which is on at 5, and for 3, which is on at 9. It starts at 9 and needs 4 minutes, so the grid is ready at 13.

## Understand The Problem

- A rule `u v` is an edge from `u` to `v`.
- A substation starts at the largest finish minute among those it waits for.
- A circle of edges means `-1`.

> **Note:** Many substations start side by side, so times are never added across separate branches. Only one chain of waiting decides the answer.

## Coming Up With The Solution

### Example 1: two feeders of very different speed

Take times 2, 8 and 1, with rules 1 3 and 2 3. Substations 1 and 2 begin at once and are on at 2 and 8. Substation 3 must wait for both, so it begins at 8 and is on at 9. The answer is 9, not 11.

**Why this example?** It separates the maximum of the feeders from their sum.

### Brute force

Apply every rule again and again until no finish minute moves. A chain of 30000 listed backwards needs 30000 rounds of 30000 rules.

### Optimal

Count how many rules point into each substation. Put those with count 0 in a queue. Take one out, set its finish to start plus time, push that minute to everyone after it and lower their counts. A count that drops to 0 joins the queue. If fewer than `n` ever join, a circle exists.

## Writing The Solution

Read the input, call `gridReady`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:substations-switch-on-last-min-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: forgetting the circle check, which quietly prints a number for a grid that can never start.

**In a graph without circles, the longest chain decides when everything ends.**
