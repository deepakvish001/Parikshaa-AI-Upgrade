## Problem

**Count the pairs of boreholes, east and deeper, that have exactly one borehole between them both by place and by depth.**

```text
Input         Output
6             2
1 4 2 6 3 5
```

Between the depths 1 and 3 only the 2 lies in the way, because 4 is deeper than 3. Between 2 and 5 only the 3 lies in the way.

## Understand The Problem

- Think of points: place on one axis, depth on the other. A borehole in the way lies inside the rectangle of the pair.
- The rectangle must hold exactly one point, not zero and not two.
- The count can pass 2^31.

> **Note:** All depths are different, so there are no ties to care about.

## Coming Up With The Solution

### Example 1: a cut with one stop on either side

Let the west half be 20, 30 and the east half 25, 40. For the pair 20 and 40 both 30 and 25 are in the way. For 30 and 40 nothing is. For 20 and 25 nothing is, because 30 is too deep. So no pair has exactly one stop.

**Why this example?** The stops of a pair are its west stops plus its east stops. The two parts can be counted apart.

### Brute force

Try all pairs and count the boreholes between them. Even with a clever walk from every borehole this is about 5 billion steps.

### Optimal

Cut the road in the middle and go from shallow to deep. A west borehole is spoiled only by deeper west ones to its east. Keep a stack of those with no blocker. A new borehole pops the tail; the popped ones now have one blocker and move to a second stack, whose own tail is thrown away first. Both stacks stay sorted by depth. Do the same in the east. For `j` this gives the two deepest visible east depths, `B1 > B2`. One stop in the east: free west boreholes with depth between `B2` and `B1`. One stop in the west: once blocked ones deeper than `B1`. Binary search counts both.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-one-blocking-borehole-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: moving the popped ones in the order of popping. Then the second stack is not sorted.

**An element that leaves a monotone stack is not dead: it has been blocked exactly once.**
