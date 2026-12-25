## Problem

**Count the pairs of pools whose new tunnel makes one dive through all tunnels possible.**

```text
Input   Output
6 4     9
1 2
2 3
3 4
4 5
```

The tunnels form a path from 1 to 5 with pool 6 apart. The new tunnel needs at least one odd end, and may not sit only on tunnel-free pools. That leaves 9 pairs.

## Understand The Problem

- A dive through every tunnel once is an Euler path of the graph.
- It exists when all tunnels are in one piece and at most 2 pools have an odd number of tunnels.
- Pools with no tunnel do not need to be reached, unless the new tunnel is there.

> **Note:** The answer can be about 5 billion, so use 64 bits.

## Coming Up With The Solution

### Example 1: two separate tunnels

Take tunnels 1-2 and 3-4. There are two pieces and four odd pools. The new tunnel must join the pieces, and it must remove two odd pools, so both ends are odd: 2 times 2 is 4 pairs.

**Why this example?** Both conditions bite at once.

### Brute force

Try each pair, add the tunnel, and test the graph. That is about 5 billion graph searches.

### Optimal

Count the pieces that have tunnels and the odd pools. With no piece every pair works. With more than 2 pieces or more than 4 odd pools nothing works. With one piece the pair must not be two tunnel-free pools; for 2 odd pools at least one end is odd, and for 4 both ends are odd. With two pieces the ends lie in different pieces; for 2 odd pools at least one end is odd, and for 4 both are odd. Each case is one formula over the sizes.

## Writing The Solution

Read the input, call `countNewTunnels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-new-tunnel-to-check-all-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: Forgetting that two tunnel-free pools, joined to each other, make a new piece.

**One new edge changes two parities and merges at most two pieces.**
