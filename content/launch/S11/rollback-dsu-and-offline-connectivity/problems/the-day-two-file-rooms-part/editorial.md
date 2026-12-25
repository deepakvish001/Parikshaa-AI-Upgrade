## Problem

**For each pair of rooms, find the day on which the bricking first separates them.**

```text
Input     Output
4 4 3 3   2 3 -1
1 2
2 3
1 3
3 4
1 2
1 3
3 4
```

Read backwards, door 3-4 is open from the start, then doors 1-3, 2-3 and 1-2 come back on days 3, 2 and 1. Room 2 joins the others through the day 2 door, so pair (1, 2) has answer 2.

## Understand The Problem

- Door `i` is open after day `j` exactly when `j < i`, or `i > d`.
- A pair parts once and never meets again.
- `0` and `-1` are the two ends: never linked, or still linked.

> **Note:** Deleting from a union find is hard. Adding is easy, and the order of the days is known in advance.

## Coming Up With The Solution

### Example 1: a line of four rooms

Rooms 1-2-3-4 in a line, doors bricked from left to right, all three. Backwards, 3-4 is added with day 3, then 2-3 with day 2, then 1-2 with day 1. The path from room 2 to room 4 has days 2 and 3, so the pair parts on day 2. The path from 1 to 4 includes day 1.

**Why this example?** It shows that the earliest door on the route decides, not the latest.

### Brute force

For every day, find the groups again and test every pair. With 30000 days and 60000 rooms and doors this is about 2 billion steps.

### Optimal

Add the doors from `m` down to `1`. A door that joins two groups makes one link, stamped with its own day, or with `d+1` if it is never bricked. Join by size and never compress, so every path stays short. The forest holds, for each two rooms, the latest possible route: the smallest stamp on it is the day they part. To walk the path, move the end with the smaller group size upward until the ends meet. If it is a root, they were never linked.

## Writing The Solution

Read the input, call `partDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:the-day-two-file-rooms-part-run]]

The time complexity is O((n + m + k) log n) and the extra space is O(n + m + k).

Common mistake: compressing paths. It removes links, and the days go with them.

**When a union find never compresses, its forest remembers when things were joined.**
