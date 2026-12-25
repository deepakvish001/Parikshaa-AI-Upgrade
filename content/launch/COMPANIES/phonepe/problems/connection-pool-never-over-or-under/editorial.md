## Problem

**Count the orders of a takes and b give-backs that keep the busy count between 0 and cap.**

```text
Input     Output
2 1 4 4   16
```

With cap 2 and one busy, every two events leave the middle and come back, with two ways each. Four such pairs give 16.

## Understand The Problem

- The busy count is a walk: plus one for T, minus one for G.
- The end value is always s + a - b, so it must be in range.
- All orders with a T and b G letters number C(a+b, a).

> **Note:** The walk must never touch -1 or cap + 1.

## Coming Up With The Solution

### Example 1: a small pool

Take cap 1, nothing busy, 2 takes and 2 give-backs. The only safe order is T G T G, so the answer is 1. All orders number 6, and five of them leave the pool.

**Why this example?** A pool of size 1 makes both walls matter, so reflecting once is not enough.

### Brute force

A table of ways for every busy count, updated for each event, costs about events times cap. That is close to a trillion steps at the limits.

### Optimal

A path that touches a wall can be reflected from there, which turns it into a path to a mirrored end point. Paths that touch both walls are removed twice, so we add them back, and so on. The mirrored end points repeat every 2 times (cap + 2). In counts of take steps this is a step of P = cap + 2. Add the binomials at x = a mod P and subtract those at x = b - s - 1 mod P. There are at most (a + b) / P + 1 of each, and factorials give each in constant time.

## Writing The Solution

Read the input, call `safeOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:connection-pool-never-over-or-run]]

The time complexity is O(a + b) and the extra space is O(a + b).

Common mistake: subtracting only the paths that cross each wall once, so paths that cross both are counted wrongly.

**Two walls mean reflections that alternate, and the answer is a short alternating sum.**
