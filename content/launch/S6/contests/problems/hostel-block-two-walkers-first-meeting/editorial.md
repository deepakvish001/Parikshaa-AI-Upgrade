## Problem

**For each night find twice the first minute at which two walkers on tree paths are at the same point, or -1.**

```text
Input         Output
5 3           3
1 2 3 2       6
1 4 0 4 1 0   -1
1 3 2 5 2 2
1 2 0 3 4 0
```

In sample 1 the first night is a head-on walk over 3 corridors, so they cross after 1.5 minutes and the answer is 3.

## Understand The Problem

- Only points on both paths can be meeting places.
- The shared part of two tree paths is one path, or one landing, or empty.
- A meeting may be inside a corridor, which is why twice the minute is asked.

> **Note:** After the shared part is known, the tree is no longer needed. It is a straight line with two entry minutes.

## Coming Up With The Solution

### Example 1: a delay that is just small enough

Say the shared part has 3 corridors, Aman enters it at minute 4 and Bina enters from the other end at minute 6. The difference 2 is at most 3, so they meet at (4 + 6 + 3) / 2 = 6.5, and the answer is 13.

**Why this example?** With a difference of 4 Aman would already have left the part, and the answer would be -1.

### Brute force

Write down both paths and follow the walkers half minute by half minute. Each night can cost 100000 steps, about a billion in all.

### Optimal

Build the ancestor tables. The landing where the path from `c` joins Aman's path is the deepest of the three lowest common ancestors of `a`, `b`, `c`. Do the same for `d` and call the two landings x and y. If x equals y, they share that landing only if it lies on Bina's path. Otherwise the shared part is x to y. If x is nearer to `a` than y, both walk the same way and meet only when they enter x together. If not, they walk towards each other: compare the difference of the entry minutes with the length.

## Writing The Solution

Read the input, call `meetTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-block-two-walkers-first-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: forgetting the crossing inside a corridor, or saying that two walkers who go the same way can catch up.

**Cut the problem down to the shared segment, then it is school arithmetic.**
