## Problem

**Make every lane one-way with no possible round trip, so that the yard prices add up to as little as possible.**

```text
Input   Output
3 3     15
1 2
2 3
3 1
7 1 8
6 2 9
5 1 9
```

In a triangle without a round trip, one hamlet gets 0 incoming lanes, one gets 1 and one gets 2. The best of the six such plans costs 15.

## Understand The Problem

- `yard[v][k]` is paid once for `v`, with `k` its number of incoming lanes.
- The incoming lanes over all hamlets always add up to `m`.
- A round trip may be long, not only three lanes.

> **Note:** The price lists may rise and fall in any way, so no greedy rule about big or small counts works.

## Coming Up With The Solution

### Example 1: a path of three hamlets

Take lanes 1-2 and 2-3, with hamlet 2 cheap only at one incoming lane. The line 1, 2, 3 gives the counts 0, 1, 1. The line 2, 1, 3 gives 0 at hamlet 2 and 1 at both ends. The line 1, 3, 2 gives hamlet 2 two incoming lanes. Every direction of the two lanes appears in some line.

**Why this example?** It shows that choosing directions and choosing a line are the same thing.

### Brute force

Try both directions of all lanes and reject round trips. With 153 lanes that is 2^153 choices.

### Optimal

If there is no round trip, some hamlet has no incoming lane; put it first, remove it, and repeat. This gives a line in which every arrow points forward. Also, any line gives a legal direction. So choose a line. When v is placed, its incoming lanes are exactly its neighbours already placed, a number that depends only on the set and on v. So `best[set + v] = best[set] + yard[v][placed neighbours]`.

## Writing The Solution

Read the input, call `cheapestYards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-lanes-turning-yard-bil-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: placing next the hamlet that is cheapest right now. It changes the price of every neighbour that comes later.

**A question about directions without cycles is often a question about orders.**
