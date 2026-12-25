## Problem

**Find the earliest minute at which the tug can be at junction n while obeying every light.**

```text
Input     Output
4 3       5
0 0 3 0
0 0 0 0
1 2
2 3
3 4
```

The light at junction 3 forces the tug to drive back and forth once, so it arrives at minute 5 and not minute 3.

## Understand The Problem

- A red junction cannot be occupied at that minute.
- Standing still is allowed only at a bay.
- The same junction may be worth visiting again.

> **Note:** All lights repeat together every 60 minutes, the smallest number that 2, 3, 4, 5 and 6 divide.

## Coming Up With The Solution

### Example 1: a light right next to the start

Junctions 1 and 2 are joined, junction 2 has p = 3 and junction 1 has a bay. Minute 1 is fine at junction 2, since 1 % 3 is 1. So the answer is 1. With p = 2 minute 1 is red, the tug waits one minute at junction 1 and arrives at minute 2.

**Why this example?** It shows how a bay changes the minute of arrival.

### Brute force

Keep the set of junctions for every minute. There are up to 600000 minutes and 20000 taxiways, which is far too slow.

### Optimal

Two visits to a junction are the same if the minute has the same remainder modulo 60, because every light then looks the same. So search over at most 60 times n states. Each drive, or wait at a bay, moves one minute forward, so a breadth-first search meets the states in order of time. A move is allowed if the next junction is not red at the next minute. The first time junction n appears is the answer. If the search ends, the answer is -1.

## Writing The Solution

Read the input, call `earliestMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tug-that-cannot-stop-at-red-li-run]]

The time complexity is O(60 · (n + m)) and the extra space is O(60 · n).

Common mistake: marking a junction as visited once and for all.

**When rules repeat in time, add time modulo the period to the state.**
