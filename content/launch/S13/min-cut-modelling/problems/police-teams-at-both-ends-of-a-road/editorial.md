## Problem

**Choose 0, 1 or 2 teams for each junction with the smallest total payment.**

```text
Input   Output
5 5 2   19
2 6
9 9
5 9
1 5
5 10
1 2 3
2 3 3
3 1 8
3 4 8
4 5 7
5 1 6
1 4 5
```

One team everywhere costs 22 and pays no fine. Leaving junction 2 empty saves 9 and costs 6 in fines, so 19.

## Understand The Problem

- A busy road pays for each team missing below 2.
- A leader rule pays only when `v` has more teams than `u`.
- The second team never costs less than the first.

> **Note:** Busy roads may form odd cycles, so we cannot flip every second junction.

## Coming Up With The Solution

### Example 1: a triangle

Take three junctions with `a = 5`, `b = 20` and three busy roads with `p = 9`. No teams cost 6 · 9 = 54. Two teams at one junction cost 25, and the far road still pays 18. One team everywhere costs 15 and pays no fine, so 15 is best.

**Why this example?** Here a flip fails, but the middle value 1 is good for every road at once.

### Brute force

All plans are 3^300, far too many.

### Optimal

Write the teams of a junction as `x + y`, two yes/no answers, and flip the side of `y`. The team cost is `a·x + a·y`, plus `b - a` if both are yes. A road pays `p` if `x_u` and `y_v` are both no, and `p` if `y_u` and `x_v` are both no. Each such pair has one flipped node, so it is a normal edge. A rule compares `x` with `x` and `y` with `y`. A real plan writes 1 team as x = yes, y = no, and pays exactly its price. The other way, for any answers the plan `x + y` never costs more than the cut. So the cut is the answer.

## Writing The Solution

Read the input, call `cheapestDuty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:police-teams-at-both-ends-of-a-run]]

The time complexity is O(V^2 · E) worst case for Dinic with V = 2n + 2 nodes and E = 3n + 2m + 2r edges, far less in practice and the extra space is O(n + m + r).

Common mistake: trying to use only one copy, or only one of the two edges of a road.

**When a graph is not two-sided, double it: the sum of the two copies is the answer in halves.**
