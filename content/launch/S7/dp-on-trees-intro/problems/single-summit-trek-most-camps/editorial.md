## Problem

**Find the most camps on a route whose heights climb to one summit and then fall.**

```text
Input            Output
7                5
5 3 8 1 10 4 2
1 1 2 3 3 4
```

The route 4, 2, 1, 3, 5 climbs from 1 to 10 metres over five camps. The longer route from camp 7 first goes down and then up, so it does not count.

## Understand The Problem

- The route is unique for every pair of camps.
- Both strict rules matter: equal heights end a trek.
- The summit can be anywhere on the route, also at an end.

> **Note:** The usual longest path ignores heights, so it can give a route with a valley in it.

## Coming Up With The Solution

### Example 1: a bent route

Take camp 1 at height 5, camp 2 at 2 under it, camp 3 at 7 under it, and camp 4 at 4 under camp 3. From camp 1, the arm to camp 2 only falls. The arm to camps 3 and 4 rises to 7 and then falls. Together they read 2, 5, 7, 4: four camps.

**Why this example?** The summit, camp 3, is not the camp where the two arms meet.

### Brute force

Start a walk at every camp. On one long climbing trail this is about 5 billion steps.

### Optimal

Let fall[v] count the camps below v in the best arm that only falls, and hill[v] the same for an arm that may rise first and then falls. A child with lower height gives a falling arm, which is also a hill arm. A higher child gives only a hill arm. A route turning at p uses two different children, and at least one arm must be falling. So before adding a child, join it with what p already has, both ways. Every hill arm alone is a trek too.

## Writing The Solution

Read the input, call `summitTrek`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:single-summit-trek-most-camps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining two arms that both rise first. That route has two summits.

**For a path with a shape rule, keep one arm length for each stage of the shape.**
