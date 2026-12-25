## Problem

**Choose the one poster whose removal leaves the most bare tiles.**

```text
Input     Output
4 6 4     14 3
1 1 2 3
1 2 2 4
3 3 4 6
1 5 1 6
```

Six tiles are bare. Poster 3 covers eight tiles that no other poster touches, more than any other, so the wall gets 14 bare tiles.

## Understand The Problem

- A tile under two or more posters stays covered whichever one comes down.
- A tile under exactly one poster becomes bare only if that one is taken down.
- The answer is the bare tiles now plus the tiles the chosen poster covers alone.

> **Note:** Painting every poster tile by tile can take 4 · 10^10 steps.

## Coming Up With The Solution

### Example 1: a large poster that is mostly hidden

A 1 by 6 wall with posters on columns 1-6, 1-4 and 5-5. Counts are 2 2 2 2 2 1. Only column 6 is covered once, by poster 1. So poster 1 frees 1 tile and the answer is `1 1`.

**Why this example?** The largest poster is not always a large gain: its size says nothing about what lies above or below it.

### Brute force

Remove each poster in turn and repaint all the others. This is far too slow for 40000 posters.

### Optimal

Add +1 and -1 at the four corners of each poster and take a running sum: every tile now knows its count. Put 1 on tiles of count 1 and build a 2D prefix sum. Each poster's gain is one rectangle sum.

## Writing The Solution

Read the input, call `removeOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-wall-one-poster-comes-d-run]]

The time complexity is O(R · C + k) and the extra space is O(R · C).

Common mistake: choosing the largest poster, or forgetting the tiles that are bare already.

**Ask what changes when one item is removed: here only cells covered exactly once.**
