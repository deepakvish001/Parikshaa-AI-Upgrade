## Problem

**Count the groups of boats that can pass messages, and the largest one.**

```text
Input   Output
5 3 3   2 3
1 4
9 8
4 1
2 2
10 7
```

In sample 1 the boat (1, 4) talks to (2, 2), and (2, 2) talks to (4, 1). The boats (9, 8) and (10, 7) talk to each other but to nobody else. So there are 2 groups and the biggest has 3 boats.

## Understand The Problem

- Both limits must hold at once.
- Equal to the limit still counts.
- Boats at one position can always talk.

> **Note:** The number of direct pairs can be about 800 million, so listing them is not possible.

## Coming Up With The Solution

### Example 1: three boats going east

Take X = 5 and Y = 5, boats (0, 0), (4, 4) and (8, 0). The first two can talk. The third can talk to the second, not to the first. All three form one group.

**Why this example?** The third boat reaches the first only through the middle one.

### Brute force

Test all pairs and join them. With 40000 boats that is 800 million tests.

### Optimal

Sort by east position. When a boat arrives, look at earlier boats whose north position is between `y` and `y + Y`. Those that are also within X in the east are all within X and Y of each other, so they were joined before. It is enough to join with one of them, and the latest one is the one most likely to be within X. A tree that keeps, for each north position, the latest boat answers this with a range maximum. Do the same for `y - Y` to `y`.

## Writing The Solution

Read the input, call `radioGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fishing-boats-that-can-pass-me-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: looking at the boat nearest in height. It may be too old, while a boat a little farther in height is recent.

**When neighbours of a point are already joined, one edge to them is enough.**
