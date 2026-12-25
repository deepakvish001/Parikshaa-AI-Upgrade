## Problem

**For every start, find the last camp of a walk that always takes the biggest side and never turns back.**

```text
Input   Output
5       4 4 1 1 1
1 2
2 3
3 4
3 5
```

From camp 1 the walk is 1, 2, 3, 4. From camp 3 it is 3, 2, 1, because the side of camp 2 holds two camps.

## Understand The Problem

- The size of a path is the number of camps on the far side of it.
- Sizes do not change during a walk; only the path you came from is removed from the choice.
- So a situation is a camp and the neighbour you came from.

> **Note:** There are up to `2(n - 1)` such pairs, and a star makes it costly to scan all neighbours for each of them.

## Coming Up With The Solution

### Example 1: a long arm and a short arm

Take the line 1, 2, 3 with an extra camp 4 on camp 1. From camp 1 the side of camp 2 has 2 camps and the side of camp 4 has 1. So the herd goes to 2, then 3. From camp 2 the side of camp 1 has 2 camps, so it goes to 1, then 4.

**Why this example?** The two starts walk in opposite directions, so one rooted direction is never enough.

### Brute force

Walk from every start. On a line of 60000 camps each walk is at least 30000 steps, about 2.7 billion in all.

### Optimal

Root the tree at camp 1 and count the subtree sizes. The side toward a child has the child's size; the side toward the parent has `n` minus your own size. Keep the best two neighbours of each camp. If you came from the best one, you take the second; otherwise you take the best, no matter where you came from. So each camp has only two states. Follow states until one is known or the walk stops, then give that end to every state on the way.

## Writing The Solution

Read the input, call `stopCamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:herd-stops-after-big-side-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at children, or forgetting that the side toward the parent can be the biggest.

**When only the excluded neighbour matters, keep the top two and the states shrink to two per node.**
