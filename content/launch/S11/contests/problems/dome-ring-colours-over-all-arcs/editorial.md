## Problem

**Add up the number of different colours over all n·n arcs of a ring of lamps.**

```text
Input       Output
5           57
1 2 1 3 2
```

There are 3 colours and 25 shows, so at most 75. The gaps of colour 1 have 1 and 2 lamps, of colour 2 have 2 and 1, and colour 3 has one gap of 4 lamps. The missed shows are 4, 4 and 10, so the answer is 57.

## Understand The Problem

- A show is a start and a length, so the full circle is counted once for every start.
- A colour adds 1 to every show that holds at least one lamp of it.
- A show that misses a colour lies inside one gap of that colour.

> **Note:** Because a gap is shorter than n, an arc inside it is never the full circle, and each missed show is counted exactly once.

## Coming Up With The Solution

### Example 1: one rare colour

Take 4 lamps with colours 1 1 1 2. Colour 2 has one gap of 3 lamps, so it misses 6 of the 16 shows and adds 10. Colour 1 has a gap of 1 lamp, between lamp 4 and itself around the circle, so it adds 15. The sum is 25.

**Why this example?** The gap of colour 1 is found only if the ring is closed.

### Brute force

Grow an arc from every start and keep a set of colours. That is n·n = 10 billion steps.

### Optimal

Group the lamp numbers by colour. For each colour start with n·n. Walk its lamps in order, with the lamp before the first one being the last one minus n. For every gap of g lamps subtract g(g+1)/2. All gaps of all colours together are at most 2n numbers, so the work is in the grouping.

## Writing The Solution

Read the input, call `arcColours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dome-ring-colours-over-all-arc-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cutting the ring into a line, or computing g(g+1) in 32 bits.

**When a sum over many segments asks for distinct things, count for each thing the segments that miss it.**
