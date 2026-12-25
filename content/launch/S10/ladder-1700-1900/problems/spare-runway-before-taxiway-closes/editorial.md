## Problem

**Pick one junction for a new runway so that the worst single closure strands as few planes as possible.**

```text
Input         Output
6 5 1         8 4
0 2 3 9 3 5
1
1 2
2 3
3 4
1 5
5 6
```

The airport is two arms from junction 1. The long arm holds 14 planes and the short one 8. A runway at the far end of the long arm saves every closure there, so 8 is left.

## Understand The Problem

- A closure can strand planes only if the taxiway is the only link between two parts.
- A part that already has a runway is never stranded.
- The new runway saves exactly the far parts that contain it.

> **Note:** Build the search tree from a junction with a runway. Then the near side of every critical taxiway has a runway, and only the far side can be in trouble.

## Coming Up With The Solution

### Example 1: two short arms

Take junction 1 with a runway, junction 2 with 4 planes and junction 3 with 6 planes, both joined to 1. The values are 4 and 6. A runway at 3 leaves 4, a runway at 2 leaves 6, a runway at 1 leaves 6. So junction 3 wins with 4.

**Why this example?** It shows that the new runway removes one value and the other arm decides the answer.

### Brute force

Try every junction and every closure and search each time. With 40000 junctions this is about 10^15 steps.

### Optimal

Find the critical taxiways with the entry time and the lowest reachable time of each junction. Value each one by the planes below it, or 0 if a runway is below. A runway at `x` cancels the values on the path from the root to `x`. So for every junction keep the largest and second largest value among its child branches, and go from the top downwards: the outside value of a child is the larger of its parent's outside value and the best sibling branch. The result at `x` is the larger of its outside value and its best child branch. Take the smallest result.

## Writing The Solution

Read the input, call `spareRunway`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spare-runway-before-taxiway-cl-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent by junction number. With two parallel taxiways you must skip only the one you came by.

**Removing one edge is a question about bridges, and one extra good node cancels one path.**
