## Problem

**Find the first day after which some strongly connected group has at least `k` villages.**

```text
Input   Output
5 9 3   6
1 2
2 3
4 5
5 4
3 4
3 1
2 1
5 1
1 4
```

On day 5 the largest circle has 2 villages. On day 6 the track 3 to 1 closes the loop 1, 2, 3, so the answer is 6.

## Understand The Problem

- Tracks open in input order, so day `i` means the first `i` tracks.
- A circle is a strongly connected group.
- The answer `-1` means even all `m` tracks are not enough.

> **Note:** A circle does not need to be one simple loop. Two loops through a shared village count together.

## Coming Up With The Solution

### Example 1: two loops that join late

Take `k = 4`. Tracks in order are 1 to 2, 2 to 1, 3 to 4, 4 to 3, 2 to 3, 4 to 1. After day 4 there are two circles of size 2. Day 5 links them one way only. Day 6 gives the way back, and all 4 villages form one circle. The answer is 6.

**Why this example?** Two small circles are not one big circle until there are ways in both directions.

### Brute force

Open one track per day and find the circles again each time. That is about 40000 runs over 70000 villages and tracks, close to 3 billion steps.

### Optimal

Adding a track never takes a walk away, so the largest circle only grows with the day. Therefore "there is a circle of `k`" is false for some days and then true for ever. Binary search for the first true day, with range 1 to `m + 1`, where `m + 1` means never. To test day `d`, build the graph of the first `d` tracks and run Tarjan with your own stack. That is about 16 runs in all.

## Writing The Solution

Read the input, call `firstDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-a-big-round-circle-f-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: looking for one long loop. Several short loops that share villages also form one circle.

**A property that only ever turns on can be found by binary search on time.**
