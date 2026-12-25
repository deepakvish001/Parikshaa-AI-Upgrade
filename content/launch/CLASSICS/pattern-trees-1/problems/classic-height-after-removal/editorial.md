## Problem

**For each night, find how far from station 1 trains can still go when station x and everything beyond it are cut off.**

```text
Input     Output
6 4       1
2 3       2
0 0       3
4 5       3
0 0
0 6
0 0
3 5 2 4
```

The longest route is 1, 3, 5, 6 with 3 hops. Station 3 carries it, so closing there leaves 1 hop. Closing at 5 leaves station 4 at 2 hops. Stations 2 and 4 are not on the route.

## Understand The Problem

- The depth of a station is its hops from station 1.
- The reach of a station is the largest depth found at or below it.
- Each night starts from the full tree.

> **Note:** A night can never close station 1, so at least 0 hops always remain.

## Coming Up With The Solution

### Example 1: the help comes from a cousin

Take 1 with stations 2 and 3, then 4 under 2 and 5 under 3, then 6 under 4. Depth 2 has stations 4 and 5 with reaches 3 and 2. Close at 4: the answer is 2, from station 5. Close at 2: depth 1 has reaches 3 and 2, so the answer is 2.

**Why this example?** Station 5 saves the answer although it is not a sibling of station 4.

### Brute force

Walk the tree again each night and skip station x. With 80000 stations and 20000 nights this is about 1.6 billion steps.

### Optimal

Cutting at x removes only what is below x. Every station at depth d, other than x, keeps its whole reach. So the answer is the largest reach among them. Store the two largest reaches per depth, so one of them never belongs to x. If no other station has that depth, the answer is d - 1.

## Writing The Solution

Read the input, call `closedHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-height-after-removal-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: updating the second best only when the best is beaten. A later, smaller reach must still be able to take second place.

**When one item is removed at a time, the best two of each group are enough.**
