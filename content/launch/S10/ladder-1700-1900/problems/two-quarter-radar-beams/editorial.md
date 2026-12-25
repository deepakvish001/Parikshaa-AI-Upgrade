## Problem

**Cover the most priority with two quarter-circle beams.**

```text
Input     Output
5         10
3 1 4
1 2 1
-3 1 2
-3 -1 2
-2 -3 1
```

The planes fall into two groups, each inside 90 degrees, so both beams together take all 10.

## Understand The Problem

- Only the direction of a plane matters, not its distance.
- Planes in one direction are always covered together.
- A beam can be turned until its first edge meets a plane, without losing any.

> **Note:** The two beams need not be disjoint, but counting a plane twice is never allowed.

## Coming Up With The Solution

### Example 1: a trap for the greedy

Directions at 0, 60, 120 and 180 degrees with weights 2, 3, 3, 2. The best single beam takes 60 and 120, total 6, and then only 2 more fits. Two beams over 0 and 60, and over 120 and 180, take all 10.

**Why this example?** It shows that the first beam must be chosen together with the second.

### Brute force

Try every pair of plane directions as the two starting edges and count the union. That is cubic.

### Optimal

Sort the distinct directions and walk two pointers to find where each window ends, using integer cross and dot products. Fix one beam as a full window. The second lives in the arc that is left. Windows that end inside the arc keep their full weight, and a sliding maximum gives the best. Windows that stick out are cut at the end of the arc, and the earliest of them is the largest. All borders move only forward.

## Writing The Solution

Read the input, call `bestTwoBeams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-quarter-radar-beams-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the best beam first and then the best of the rest.

**For two windows on a circle, fix one and solve a line.**
