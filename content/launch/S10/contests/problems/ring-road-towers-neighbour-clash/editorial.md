## Problem

**Count the fewest towers to retune so that no two neighbours on the ring share a channel.**

```text
Input           Output
7               2
5 5 8 8 8 2 5
```

Read the ring from tower 3: stretch 8 8 8, then 2, then 5 5 5. The halves are 1, 0 and 1.

## Understand The Problem

- The road is a ring, so the last and first tower are neighbours.
- A retuned tower can get a fresh channel, so it never makes a new clash.
- Only towers inside a stretch of one channel matter.

> **Note:** Because new channels are free, different stretches do not affect each other.

## Coming Up With The Solution

### Example 1: a stretch over the join

Channels 2 2 3 4 2. The last tower and the first two are on channel 2, one stretch of 3. It needs one visit, at tower 1.

**Why this example?** Reading it as a line would see stretches of 2 and 1. That happens to give 1 here, but stretches of 3 and 3 would give 2 instead of 3.

### Brute force

Try every set of towers to visit. That is 2 to the power n sets, so it works only for about 20 towers.

### Optimal

In a stretch of L equal towers there are L - 1 clashing pairs, and one visit fixes at most 2 of them. Visiting every second tower uses L / 2 visits, so that is the best. Begin at a tower whose channel differs from the one before it, so no stretch is split. If no such tower exists the whole ring is one channel: an odd ring needs one visit more, (n + 1) / 2, and a single tower needs none.

## Writing The Solution

Read the input, call `minRetunes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-road-towers-neighbour-cla-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting that tower n touches tower 1.

**On a ring, first find a place where it is safe to cut.**
