## Problem

**Find the cheapest set of booths that every route from `1` to `n` meets exactly once.**

```text
Input   Output
5 6     7
1 2 4
1 3 3
2 4 2
3 4 6
4 5 7
2 5 3
```

The two roads out of junction 1 cost 4 + 3 = 7. The other ways to separate junction 1 from junction 5, like the two roads into junction 5 for 7 + 3 = 10, cost more.

## Understand The Problem

- A route may turn in loops, so a road on a loop of some route can never have a booth.
- A road that no route uses does not matter: it needs no booth and it limits nothing.
- With no route at all the answer is `0`.

> **Note:** The answer is `-1` exactly when a car can go from the market back to the exit.

## Coming Up With The Solution

### Example 1: a cheap cut that is crossed twice

Take the roads 1 -> 2 for 1, 3 -> 4 for 1, 2 -> 3 for 5, 1 -> 3 for 9 and 2 -> 4 for 9. The booths on 1 -> 2 and 3 -> 4 stop every route for 2 rupees, but the route 1, 2, 3, 4 pays twice. The best correct choice is 1 -> 2 and 1 -> 3 for 10.

**Why this example?** It shows that the usual minimum cut is not enough.

### Brute force

Testing every set of booths takes `2^m` rounds, impossible for 3000 roads.

### Optimal

Call a junction "unpaid" or "paid". A booth stands on each road from unpaid to paid. No useful road may go from paid to unpaid, so give each useful road an unlimited edge back. The minimum cut then never picks such a split. A flow of unlimited size means -1.

## Writing The Solution

Read the input, call `cheapestTolls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-toll-on-every-route-run]]

The time complexity is O(n^2 · m) worst case for Dinic, far less in practice and the extra space is O(n + m).

Common mistake: adding back edges for roads on no route. They forbid good choices.

**An unlimited edge says "this pair of sides is not allowed".**
