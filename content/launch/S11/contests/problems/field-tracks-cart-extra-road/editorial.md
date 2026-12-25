## Problem

**Add the cheapest road drives so that all tracks fit into one closed drive from kiln s.**

```text
Input        Output
5 3 1        13
0 2 5 9 14
1 3
4 5
5 4
```

Only kilns 1 and 3 have an odd number of tracks, so the gaps between them are driven once. Kilns 4 and 5 are a separate piece, reached by driving one gap twice.

## Understand The Problem

- Each track is driven once, and road parts may be driven any number of times.
- A kiln with no track matters only if it is `s`.
- A track from a kiln to itself adds 2 to its count.

> **Note:** A closed drive exists when every kiln has an even count of tracks and road drives, and all used parts are joined.

## Coming Up With The Solution

### Example 1: two small rounds far apart

Kilns are at 0, 1, 8 and 9, the start is kiln 1, and there are two tracks 1-2 and two tracks 3-4. All counts are even, so no gap is forced. The two pieces are joined by the gap from 1 to 8, driven twice: 14.

**Why this example?** It shows that even counts alone are not enough, because the pieces must also be joined.

### Brute force

Try every gap 0, 1 or 2 times. With 30000 kilns there are 3 to the power 29999 choices.

### Optimal

Cut the road between two neighbours. Every drive across the cut comes back, so road drives there have the parity of the odd kilns on the left. An odd gap is driven once, and it joins its ends. An even gap is driven 0 or 2 times. Drop kilns that need no visit, add the gaps between the rest, and use Kruskal to join the pieces.

## Writing The Solution

Read the input, call `extraRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:field-tracks-cart-extra-road-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: joining every kiln of the road, or forgetting that the start must be joined too.

**First pay what parity forces, then buy the connections you still lack.**
