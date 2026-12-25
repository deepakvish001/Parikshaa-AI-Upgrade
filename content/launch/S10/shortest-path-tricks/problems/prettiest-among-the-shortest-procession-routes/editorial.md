## Problem

**Find the largest score X such that some shortest route has at least half of its roads at X or more.**

```text
Input       Output
4 5         9
1 2 1 9
2 4 1 2
1 3 1 5
3 4 1 6
1 4 3 100
```

Both routes over villages 2 and 3 have length 2. The one over village 2 has a road of score 9 out of two, which is already half.

## Understand The Problem

- Only routes of minimum length are allowed.
- Half is counted in roads, and it rounds up.
- `-1` only when there is no route.

> **Note:** Every score that can be an answer is the score of some road on a shortest route.

## Coming Up With The Solution

### Example 1: two routes of length 10

Route A has five roads with scores 8, 8, 1, 1, 1. Route B has two roads with scores 3 and 1. For X = 8, route A has 2 good roads of 5, not enough. For X = 3, route B has 1 of 2, enough. The answer is 3.

**Why this example?** The route with more good roads is not the better one, because it also has many more roads.

### Brute force

Walk all shortest routes and sort the scores of each. Their number grows exponentially, so this fails on a chain of diamonds.

### Optimal

A road lies on a shortest route from village 1 only when `dist[u] + len = dist[v]`; such roads go forward in distance and never form a cycle. Guess X. Give +1 to a road with score at least X and −1 otherwise. A route is good exactly when its sum is 0 or more. So take the largest sum to village n, visiting villages in the order Dijkstra took them. If it works for X, it works for every smaller X, so binary search over the scores.

## Writing The Solution

Read the input, call `bestView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:prettiest-among-the-shortest-p-run]]

The time complexity is O(m · log m) and the extra space is O(n + m).

Common mistake: maximising the number of good roads, which forgets that bad roads count too.

**A question about a median becomes a question about a sum of +1 and −1.**
