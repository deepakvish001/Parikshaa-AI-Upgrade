## Problem

**Find the single route that stays open for the most minutes in a row.**

```text
Input      Output
4 4        6
1 2 1 6
2 4 5 20
1 3 3 9
3 4 2 8
```

The route through spot 3 has latest opening 3 and earliest closing 8, so it works for 6 minutes. No other route does better.

## Understand The Problem

- A route works from the largest `l` on it to the smallest `r` on it.
- The same route must be used during the whole stretch.
- If those two times cross, the route never works.

> **Note:** A search that keeps one best window per spot fails, because a window that is long now may be cut badly by the next corridor, while a shorter one survives.

## Coming Up With The Solution

### Example 1: two routes with different opening times

Take corridors 1-2 open 4 to 20 and 2-3 open 1 to 9, and a direct corridor 1-3 open 8 to 11. With start 4, corridors 1-2 and 2-3 connect the ends and close at 9 at the earliest: 6 minutes. With start 8, the closing times allow only 4 minutes.

**Why this example?** It shows that each start time gives its own best closing time.

### Brute force

Try all routes without repeated spots. The number of routes grows exponentially.

### Optimal

The best stretch can start at the opening time of some corridor, so try each such time `s`. Only corridors with `l ≤ s` are usable. Among them we want the route whose smallest `r` is as large as possible. Sort all corridors by `r` once, largest first. Add usable ones to a DSU one by one. The moment spot 1 and spot n join, the last `r` added is that value, and the stretch is `r − s + 1` minutes. Stop early when `r` can no longer beat the best.

## Writing The Solution

Read the input, call `longestStay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-time-one-route-stays-o-run]]

The time complexity is O(m^2) and the extra space is O(n + m).

Common mistake: counting minutes in which some route is open. Changing routes in the middle is not allowed.

**Fix one end of a window, and the other end becomes a plain connectivity question.**
