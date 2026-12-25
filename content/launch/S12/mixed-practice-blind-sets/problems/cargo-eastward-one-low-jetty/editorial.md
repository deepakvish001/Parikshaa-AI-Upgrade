## Problem

**Find the cheapest way to move cargo from island 1 to island n when at most one hop may go to a lower jetty.**

```text
Input     Output
4         17
0 2 5 9
3 5 1 4
4 1 2 9
0 1 1 1
```

The best route hops to island 2 and then uses the exception to reach the lower jetty of island 4.

## Understand The Problem

- The boat of the island you leave sets the rate.
- Equal heights are allowed.
- The exception may be used on any one hop, or not at all.

> **Note:** A direct hop is always allowed, so an answer exists.

## Coming Up With The Solution

### Example 1: one island as a line

An island at x = 4 reached for 10 with rate 3 offers 10 + 3(X - 4) = 3X - 2 at place X. Another at x = 6 reached for 30 with rate 1 offers X + 24. At X = 10 the first gives 28 and the second 34, but at X = 20 the first gives 58 and the second 44.

**Why this example?** Which island is best depends on where you go, so one minimum per group is not enough.

### Brute force

Try each earlier island for each island, with both states. This is about fifty million pairs at the largest size in Python.

### Optimal

Keep clean[i] and used[i]. For a normal hop, clean comes from clean and used from used, over j with h[j] at most h[i]. For the exception, used comes from clean over any earlier j; letting it also take an upward hop changes nothing. Each j is the line r[j]X + cost[j] - r[j]x[j]. A Fenwick tree over height ranks holds in each node a Li Chao tree built on the x values that will be asked there. One more Li Chao tree holds all clean lines. Islands are processed from west to east, so only earlier ones are present.

## Writing The Solution

Read the input, call `cheapestCargo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cargo-eastward-one-low-jetty-run]]

The time complexity is O(n log² n) and the extra space is O(n log² n) or less.

Common mistake: keeping only the cheapest island of a height group, or losing the used state after further normal hops.

**A condition on an order plus a linear cost gives a tree of line containers.**
