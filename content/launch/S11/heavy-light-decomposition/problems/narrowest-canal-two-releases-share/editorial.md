## Problem

**For two releases, print the smallest width among the canals that both use, with widths changing over time.**

```text
Input       Output
6 5         5
1 1 2 2 3   4
8 5 6 9 4   -1
2 4 3 5 6   4
1 2 4
2 4 3 5 6
2 4 5 6 3
2 4 6 2 1
```

The first releases share canals 2 and 3, widths 8 and 5. After canal 2 narrows to 4 the answer is 4. The third query has no common canal.

## Understand The Problem

- A canal is named by its lower junction `i`, and its width is `width[i]`.
- A release uses every canal on the only route between its two junctions.
- Meeting at one junction is not sharing a canal, so the answer is then `-1`.

> **Note:** The direction of a release does not matter: the route from `a` to `b` has the same canals as from `b` to `a`.

## Coming Up With The Solution

### Example 1: two routes through the headworks

Take junctions 2 and 3 under 1, and junction 4 under 2. One release goes 4 to 3, the other 2 to 3. The candidates are lca(4,2) = 2, lca(4,3) = 1, lca(3,2) = 1 and lca(3,3) = 3. All of 2, 1 and 3 lie on both routes. The farthest pair is 2 and 3, so the common route is 2, 1, 3.

**Why this example?** The common part bends at its highest junction, so its two ends are not one above the other.

### Brute force

Write down the canals of both routes and intersect the two lists. A route can have 30000 canals and there are 20000 queries, about 600 million steps.

### Optimal

In a tree the common part of two routes is one connected piece, so it is itself a route. Each of its ends is where one route leaves the other, and that junction is a lowest common ancestor of an end of the first route and an end of the second. So compute four of them. A junction lies on route a to b exactly when dist(a,x) + dist(x,b) = dist(a,b). Keep those on both routes, take the deepest, then the one farthest from it. Cut that route into heavy chain pieces and take the minimum from a segment tree, leaving out the highest junction's own canal. An update changes one leaf.

## Writing The Solution

Read the input, call `sharedNarrowest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:narrowest-canal-two-releases-s-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: taking the canal above the highest junction of the common route. It belongs to the junction, not to the route.

**Reduce two paths to one path first, then use the usual chain query.**
