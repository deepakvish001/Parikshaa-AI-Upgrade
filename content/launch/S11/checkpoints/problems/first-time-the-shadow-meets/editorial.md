## Problem

**For each story, find twice the first minute at which the two walkers are at the same point, or -1.**

```text
Input         Output
5 4           3
1 2           2
2 3           -1
3 4           -1
2 5
0 1 4 0 4 1
0 1 4 0 5 4
2 1 3 0 5 4
0 1 2 5 2 1
```

On the route 1-2-3-4 walked from both ends, they are 3 corridors apart at minute 0, so they meet at minute 1.5 and the program prints 3.

## Understand The Problem

- Each walker is inside the museum only from his start until he reaches his last room.
- Meetings can happen in rooms or inside corridors.
- The printed value is twice the minute, so it is always a whole number.

> **Note:** Start times reach 10^9, so twice a time is close to 2 · 10^9.

## Coming Up With The Solution

### Example 1: a straight corridor of rooms

Rooms 1-2-3-4-5 are in a line. The thief goes from 1 to 4 starting at 0. The guard goes from 5 to 2 starting at 1. The common route is rooms 2 to 4. The thief reaches room 2 at minute 1. The guard reaches room 4 at minute 2. The times differ by 1, the common length is 2, so they meet, and twice the minute is 1 + 2 + 2 = 5.

**Why this example?** The meeting is at minute 2.5, inside a corridor.

### Brute force

Write both routes and compare them minute by minute. A route can have 20000 rooms and there are 10000 stories, about 2 · 10^8 steps.

### Optimal

They can only meet on rooms and corridors that lie on both routes, and in a tree this common part is one route. Its ends are among the lowest common ancestors of `a,c`, `a,d`, `b,c` and `b,d`: keep those that lie on both routes and take the two farthest apart. Call `x` the end the thief reaches first, at time `T1`. If the guard walks the same way, they keep a fixed gap, so they meet only if he is at `x` at `T1`: answer `2 T1`. Otherwise he reaches the other end at `T2`; they cross if `|T1 - T2| ≤ length`, and twice the time is `T1 + T2 + length`.

## Writing The Solution

Read the input, call `firstMeetings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-time-the-shadow-meets-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: Checking only rooms, which misses every crossing inside a corridor.

**First shrink two tree routes to their common route, then solve on a line.**
