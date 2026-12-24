## Problem

**Split a ring of dancers into teams of 2 to k neighbours with the smallest total of tallest minus shortest.**

```text
Input            Output
5 4              3
10 30 31 32 11
```

The heights 11 and 10 are neighbours only across the join. With 30, 31 and 32 as the other team the total is 1 + 2 = 3.

## Understand The Problem

- The dancers keep their places, so a team is a stretch of the ring.
- A team may cross from dancer `n-1` to dancer `0`.
- If no split exists, print `-1`.

> **Note:** A ring has no first dancer, so a line solution alone misses teams that cross the join.

## Coming Up With The Solution

### Example 1: a ring where the join matters

Take heights 8, 2, 3, 9 and k = 2. Cutting at the join gives teams (8,2) and (3,9), costing 6 + 6 = 12. Opening one place earlier gives teams (9,8) and (2,3), costing 1 + 1 = 2.

**Why this example?** The two openings differ a lot, so it shows why more than one must be tried.

### Brute force

Try every set of cut places around the ring and check the sizes. There are 2^n sets, hopeless for 100000 dancers.

### Optimal

Dancer 0 belongs to one team, and that team starts 0 to k-1 places before dancer 0. So open the ring at each of these places. For the line, `cost[i]` is the best total for the first `i` dancers: try a last team of size 2 to `k`, keeping its tallest and shortest as it grows. The answer is the smallest `cost[n]` over the openings.

## Writing The Solution

Read the input, call `leastUneven`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garba-ring-height-teams-run]]

The time complexity is O(n · k²) and the extra space is O(n).

Common mistake: solving only the line from dancer 0, or trying only k-1 openings.

**To break a ring, fix where the group holding one item starts.**
