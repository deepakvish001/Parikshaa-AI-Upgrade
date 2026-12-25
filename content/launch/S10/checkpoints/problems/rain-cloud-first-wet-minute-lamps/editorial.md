## Problem

**For each lamp, find the first whole minute at which the moving convex cloud covers it.**

```text
Input     Output
3 5 2 0   0
0 0       2
4 0       -1
0 4       3
4 0       -1
8 0
3 5
10 0
-3 1
```

In sample 1 the lamp (8, 0) is first reached by the front corner of the cloud, which gets there exactly at minute 2.

## Understand The Problem

- The cloud only shifts, so it is the same as moving the lamp backwards.
- A lamp can be covered for a time shorter than one minute, between two pictures.
- Touching the edge counts.

> **Note:** The lamp moving backwards traces a ray, and a ray cuts a convex shape in one piece. So the wet times of a lamp form one interval.

## Coming Up With The Solution

### Example 1: a narrow strip and a fast wind

Let the cloud be the square from x = 0 to 2 and the wind be 5 per minute. A lamp at x = 9 is covered while 7 ≤ 5t ≤ 9, that is for t from 1.4 to 1.8. There is no whole number there, so the answer is -1. A lamp at x = 11 is covered for t from 1.8 to 2.2, so its answer is 2.

**Why this example?** It shows that rounding the arrival time up is not enough: the leaving time matters too.

### Brute force

Try minute after minute and test every edge. With up to 20000 minutes, 30000 edges and 30000 lamps this is hopeless.

### Optimal

Use s = v × p (across the wind) and u = v · p (along the wind). For the cloud, s never changes and u grows by vx² + vy² a minute. Keep for every s the smallest and largest u, and build the lower and upper hull of them. For a lamp whose s is outside the cloud's range, answer -1. Otherwise binary search the edge of each hull at s. The two u values are fractions with whole numerators. From them take the ceiling of the entry time, at least 0, and the floor of the leaving time. Everything stays in integers.

## Writing The Solution

Read the input, call `firstWet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rain-cloud-first-wet-minute-la-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: using decimals and rounding a time that is exactly a whole minute the wrong way.

**Change the axes so that the motion is along one of them, then each point needs only one cut.**
