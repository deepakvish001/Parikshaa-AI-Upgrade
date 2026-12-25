## Problem

**Find the longest route that alternates climbs and descents, and count the routes of that length.**

```text
Input               Output
6                   3 2
50 10 20 80 40 30
1 1 1 2 2
```

Village 1 (50) has two lower neighbours, 2 and 3, and one higher neighbour, 4. A climb from 2 to 1 can be followed by the descent to 3. Villages 5 and 6 lie above village 2, so each can start the drive with a descent to 2: two routes of 3 roads. Going from 1 to 4 would climb twice.

## Understand The Problem

- `par` gives one road for each village after the first, so the roads form a tree.
- A route and its reverse are one route.
- With no usable road the answer is `0 n`.

> **Note:** Every route has one village closest to village 1. Count the route there and it is counted once.

## Coming Up With The Solution

### Example 1: a star with two low and one high neighbour

Put a village of height 5 in the middle with neighbours of heights 1, 2 and 9. The two low neighbours form a route of 2 roads: climb, then descend. The high one cannot join a low one, because both roads would climb. So there is exactly one route of 2 roads.

**Why this example?** It shows that which arms may meet depends on their direction.

### Brute force

Walk from every village and go on only while the direction keeps changing. This is `n` walks of up to `n` steps, billions of steps for a star of 80000 villages.

### Optimal

Handle villages from `n` down to 2, so every child is ready before its parent. For each village keep two arms that go downwards: the best one that starts with a descent and the best one that starts with a climb, with their counts. The road to child `c` gives the parent an arm whose first step is up or down; after it comes the opposite state of `c`. First join this arm with the best arm of the same direction that is already there, adding the product of the counts. Then keep it.

## Writing The Solution

Read the input, call `seesawDrive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-up-down-hill-drive-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining a climbing arm with a descending one at the top, like in an ordinary diameter.

**In a path DP with a pattern, the state is the direction of the first step, and joining two arms needs its own rule.**
