## Problem

**Find the total length of the outline of all field squares.**

```text
Input   Output
3 3     12
1 1 0
0 1 0
0 1 1
```

The 5 field squares have 20 sides in all. There are 4 pairs that share a side, and each pair hides 2 sides. That leaves 12.

## Understand The Problem

- A side needs fence when the square beyond it is water or is outside the map.
- A side between two field squares needs nothing.
- Several separate fields and inner lakes are all counted.

> **Note:** No search over connected fields is needed. Each side can be judged by looking at the two squares next to it.

## Coming Up With The Solution

### Example 1: a plus shaped field

Take the rows `0 1 0`, `1 1 1` and `0 1 0`. There are 5 field squares, so 20 sides. The middle square shares a side with all 4 others, so there are 4 shared sides. The fence is 20 - 8 = 12 metres.

**Why this example?** The middle square needs no fence at all while the other four need 3 each. It shows that the position of a square matters.

### Brute force

Put a ring of water around the map, then compare every square with its right and lower neighbour and count the pairs where field meets water. This is already fast, about 200000 comparisons, but it builds a second bigger grid.

### Optimal

Every field square starts with 4 sides. Two fields that share a side each lose that side, so the total drops by 2. Look only at the square above and the square on the left. Then every shared pair is seen exactly once, by the later square of the two. No extra grid is needed.

## Writing The Solution

Read the input, call `fenceLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-plot-fence-length-run]]

The time complexity is O(R · C) and the extra space is O(1) extra.

Common mistake: counting only the neighbours that are water and inside the map. Sides on the map edge are then lost.

**Count 4 per cell, then take 2 back for every shared side.**
