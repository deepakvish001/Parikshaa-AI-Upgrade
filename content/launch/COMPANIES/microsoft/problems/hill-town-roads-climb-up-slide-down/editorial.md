## Problem

**Find the fastest trip from junction 1 on the ground to junction n, where only climbing costs time.**

```text
Input      Output
3 3        11
1 2 3 5
2 3 1 4
1 3 10 1
```

Climbing straight to level 10 and riding once costs 11. The route through junction 2 costs 12.

## Understand The Problem

- A road keeps you on its level from end to end.
- At a junction you may change level: up costs the difference, down is free.
- She starts on level 0, so the first climb costs time.

> **Note:** The best time to a junction is not enough, because arriving higher can save a later climb.

## Coming Up With The Solution

### Example 1: a high road after a low one

Junction 2 can be reached at time 4 on level 1 (climb 1, ride 3), or at time 9 on level 8 (climb 8, ride 1). The next road is at level 8 and takes 1 minute. From the first arrival it costs `4 + 7 + 1 = 12`, from the second `9 + 0 + 1 = 10`. The later arrival wins.

**Why this example?** It shows that the level must be part of the state.

### Brute force

Keep the best time of each (junction, level) pair and relax all roads until nothing changes. This needs far too many steps for 50000 roads.

### Optimal

Make a node for each pair of a junction and a level of a road there. Sort the levels of a junction and join each pair of neighbours: up costs the difference, down costs nothing. A long climb is the sum of small ones, so no other edges are needed. This gives at most about 100000 nodes. Run Dijkstra from junction 1, level 0.

## Writing The Solution

Read the input, call `fastestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hill-town-roads-climb-up-slide-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: trying every road from every state. At a busy junction this is quadratic.

**When a transfer cost is a distance on a line, join only neighbours on that line.**
