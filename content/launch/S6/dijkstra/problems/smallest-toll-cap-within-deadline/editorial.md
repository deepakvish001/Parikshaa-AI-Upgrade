## Problem

**Find the smallest toll level with which city n can be reached within T minutes.**

```text
Input     Output
4 4 10    7
1 2 4 3
2 4 4 7
1 3 3 5
3 4 9 2
```

Level 5 allows only the way through city 3, which takes 12 minutes. Level 7 opens the road from 2 to 4 and the time falls to 8.

## Understand The Problem

- The pass limits each single toll, not their sum.
- Time is the sum of driving times on the route.
- Only road tolls can be the answer.

> **Note:** A route that is in time at level X is also in time at every higher level, because all its roads stay open.

## Coming Up With The Solution

### Example 1: a slow road with a small toll

Take 3 cities, T equal to 10, a road 1-3 of 10 minutes with toll 1, and roads 1-2 and 2-3 of 1 minute with toll 50. Level 1 gives 10 minutes, which is in time, so the answer is 1, even though level 50 is far faster.

**Why this example?** The fastest route is not what we want; we want the smallest limit that is still fast enough.

### Brute force

Try the tolls from the smallest up, and find the fastest time for each. With 20000 different tolls that is 20000 slow searches.

### Optimal

Sort the tolls. First test the largest one, since if it fails nothing works. Then binary search: run Dijkstra on time using only roads whose toll is at most the middle value. If city n is reached within T, keep the lower half, otherwise the upper half. About 15 searches are enough.

## Writing The Solution

Read the input, call `smallestPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-toll-cap-within-deadl-run]]

The time complexity is O((n + m) log m · log m) and the extra space is O(n + m).

Common mistake: taking the biggest toll of the fastest route, which may be much larger than needed.

**When a bigger limit can only help, binary search the limit.**
