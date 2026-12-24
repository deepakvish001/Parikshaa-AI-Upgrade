## Problem

**Count the islands whose fewest rides from s equal k.**

```text
Input     Output
7 7 1 2   2
1 2
1 3
2 4
3 4
3 5
5 6
6 7
```

Islands 2 and 3 are 1 ride from island 1. Islands 4 and 5 are the new islands on the second ride. So the answer is 2.

## Understand The Problem

- The distance is the fewest rides, not the length of any route.
- Island s has distance 0.
- Islands in another network are never counted.

> **Note:** An island can be reachable in k rides by a long way and still be nearer. It does not count then.

## Coming Up With The Solution

### Example 1: a ring of islands

Take a ring of 5 islands and s = 1, k = 2. Islands 2 and 5 get distance 1. Islands 3 and 4 get distance 2. The answer is 2.

**Why this example?** In a ring there are two ways to each island, and only the shorter one decides the distance.

### Brute force

Make the group of islands at distance 1 by reading all ferries, then the group at distance 2, up to k. With k near 60000 this reads 60000 ferries 60000 times.

### Optimal

Start a queue at s with distance 0. Each new neighbour gets distance plus 1 as it joins the queue. The queue handles all islands of one distance before the next. At the end count the islands whose distance equals k.

## Writing The Solution

Read the input, call `islandsAtRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:islands-exactly-k-rides-away-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting every island with distance at most k.

**A queue visits a graph ring by ring around the start.**
