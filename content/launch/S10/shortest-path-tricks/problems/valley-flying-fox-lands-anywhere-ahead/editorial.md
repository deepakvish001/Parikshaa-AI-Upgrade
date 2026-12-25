## Problem

**Find the earliest arrival time at every station using footpaths and rope slides.**

```text
Input      Output
5          0 2 3 6 10
2 10 5 5
-1 1 3 3
3 5 3 3
4 2 1 1
-1 1 5 5
```

Station 2 is one walk away at minute 2. Its slide lands on station 3 at minute 3, and walking on gives 6 and 10.

## Understand The Problem

- A footpath works both ways; a slide only from its own station into its range.
- You choose one landing station per ride.
- Unreachable stations get `-1`.

> **Note:** A slide is cheap or costly by its starting station, so a station reached first does not always give the first landing.

## Coming Up With The Solution

### Example 1: a later but better slide

Station 1 has a slide of 100 minutes to station 4. A footpath of 1 minute leads to station 2, whose slide of 1 minute also lands on station 4. Station 1 is reached first, but station 4 gets minute 2, not 100.

**Why this example?** It shows that the range must not be fixed when its station is reached.

### Brute force

Relax every footpath and every target of every slide until nothing changes. With 20000 stations and wide ranges, one round alone is 400 million steps.

### Optimal

Keep one queue of events ordered by minute. An arrival event is a walk into a station. A slide event has key (time at its station) + cost and means every station of its range can be there then. When the smallest event pops, no earlier event is left, so every station it touches that is still open is final. Remove it from the line with a next pointer, as in DSU, so no later slide looks at it again. Each station is fixed once and pushes three events.

## Writing The Solution

Read the input, call `arrivalTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:valley-flying-fox-lands-anywhe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving the range its times as soon as the slide station is reached and removing those stations. A later slide or a footpath could have been faster.

**Order the queue by landing time, and then the first range that touches a node is its best one.**
