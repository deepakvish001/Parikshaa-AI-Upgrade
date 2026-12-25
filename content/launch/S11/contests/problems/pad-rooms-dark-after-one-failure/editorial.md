## Problem

**For every room, count the other rooms that lose power if that room burns out.**

```text
Input   Output
6 5 1   4 3 1 0 0 0
1
1 2
2 3
3 4
4 2
3 5
```

Room 1 is the only generator, so its failure darkens rooms 2 to 5. Rooms 2, 3 and 4 form a ring, but everything passes through room 2 to reach room 1. Room 5 hangs from room 3.

## Understand The Problem

- A generator room that burns out loses its generator too.
- Rooms without power now are never counted.
- The burnt room itself is not counted.

> **Note:** With one extra point joined to all generator rooms, having power means being connected to that point.

## Coming Up With The Solution

### Example 1: two generators and a tail

Take rooms 1 and 2 with generators, both joined to room 3, and room 4 joined to room 3. The extra point joins 1 and 2. Removing 1 or 2 leaves the other. Removing 3 cuts only room 4, so the counts are 0 0 1 0.

**Why this example?** Two sources make a ring through the extra point, so neither is a weak place.

### Brute force

Remove each room and search from all other generators. That is about 5 billion steps.

### Optimal

Run one depth first search from the extra point. The low value of a child tells how high its subtree can climb without the tree line. If low of child c is at least the entry time of v, every way from the subtree of c to the extra point goes through v, so add the size of that subtree to v. Otherwise the subtree has another way out. Rooms the search never reaches had no power and count for nothing.

## Writing The Solution

Read the input, call `darkRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pad-rooms-dark-after-one-failu-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using a strict test, or searching from only one generator.

**Many sources become one root, and then it is the ordinary question about cut rooms.**
