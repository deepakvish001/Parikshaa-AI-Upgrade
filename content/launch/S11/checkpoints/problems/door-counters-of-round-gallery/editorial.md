## Problem

**Count the pairs of first and last room that fit the counters.**

```text
Input     Output
4         2
3 2 2 2
```

All four doors were used. Rooms 1 and 2 have odd totals, so they are the two ends, in either order.

## Understand The Problem

- A counter counts passes in both directions together.
- A door with 0 was never used.
- The pair is ordered.

> **Note:** The counters can be a billion, so the walk itself is far too long to build.

## Coming Up With The Solution

### Example 1: a walk over the last door

Take 5 rooms and counters 1 0 0 0 1. Doors 5 and 1 were used, so the used part is rooms 5, 1 and 2. Rooms 5 and 2 are odd. The answer is 2.

**Why this example?** The used doors sit at the two ends of the list but touch on the ring.

### Brute force

Try every walk and lower the counters. The number of walks grows exponentially.

### Optimal

See each pass as one edge between two rooms. A walk that uses every edge once exists when the edges hang together and at most two rooms have an odd number of them. On a ring, hanging together means the used doors form one block, also across door n. Two odd rooms must be the ends, in either order. With none, the walk is closed and can start at any touched room: n rooms if no door or every door was used, else used doors plus 1.

## Writing The Solution

Read the input, call `countNights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:door-counters-of-round-gallery-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the connection check, or reading the ring as a line.

**Parity tells the ends and connectivity tells whether a walk exists.**
