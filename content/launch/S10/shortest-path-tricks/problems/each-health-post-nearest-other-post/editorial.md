## Problem

**For every health post find the distance to the nearest other post.**

```text
Input    Output
6 6 3    9 2 2
1 4 6
1 2 2
2 3 3
3 4 4
4 5 1
5 6 1
3 6 20
```

The roads 1-2, 2-3, 3-4 make the way from village 1 to village 4, 9 long. Villages 4 and 6 are joined through village 5 with 2.

## Understand The Problem

- The answers follow the order of the posts.
- A way may pass through other posts.
- `-1` means no other post is in the same connected part.

> **Note:** Because lengths are positive, every post owns its own village.

## Coming Up With The Solution

### Example 1: a line with three posts

Villages 1 to 5 in a line with posts at 1, 3, 5 and road lengths 4, 2, 7, 1. The middle post is 6 from the first and 8 from the last. So the values are 6, 6 and 8.

**Why this example?** The nearest post of the last one is the middle one, while the middle one prefers the first.

### Brute force

One Dijkstra from each post. With thousands of posts hanging on one long line, the same villages are walked thousands of times.

### Optimal

Start one Dijkstra with all posts at distance 0, and let each village copy the owner of the village that improves it. Take the shortest way from post s to its nearest other post. Walk along it: at some road the owner changes from s to another post t. Going from s to that road and then on to t, along the region distances, is not longer than the way we took. So the minimum over boundary roads of `d[u] + w + d[v]` is exact for every post.

## Writing The Solution

Read the input, call `nearestPost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:each-health-post-nearest-other-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: thinking one value per pair of regions found first is enough, or updating only one side.

**Nearest other source is always found across a border of its own region.**
