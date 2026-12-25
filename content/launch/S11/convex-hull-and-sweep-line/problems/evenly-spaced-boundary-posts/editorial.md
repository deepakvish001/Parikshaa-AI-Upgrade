## Problem

**Find how many posts must be added so that each side of the rope has equal gaps.**

```text
Input   Output
7       1
0 0
6 0
6 6
0 6
2 0
6 3
1 1
```

The rope is a square of side 6. Only the bottom side is uneven, with gaps 2 and 4. One post at distance 4 fixes it, so the answer is 1.

## Understand The Problem

- `xs[i]` and `ys[i]` are one post; posts never share a point.
- A side goes from corner to corner, and may carry more posts.
- Sides are independent: each picks its own gap.

> **Note:** Fewer new posts means a wider gap, so for each side we want the widest gap that still hits every old post.

## Coming Up With The Solution

### Example 1: one side with two middle posts

Take a side from (0, 0) to (12, 0) with posts at 4 and 10. The step counts are 4, 10 and 12. Their gcd is 2, so the posts are at 0, 2, 4, 6, 8, 10, 12. That is 5 posts between the corners, and 2 already exist, so 3 are new.

**Why this example?** The old gaps are 4, 6 and 2. In general the best new gap need not equal any old gap, and only the gcd always works.

### Brute force

Try every pair of posts as a side and check all other posts. With 30000 posts this is far too slow.

### Optimal

Sort the posts and build the lower and upper chains, popping only on a strict wrong turn, so middle posts stay. Cut each chain into straight runs. The lattice step of a post from the start corner is `gcd(dx, dy)`. A new post must be a lattice point, and an equal gap that contains all old posts must divide all their steps, so the best gap is their gcd. The run needs `full / gap - 1` posts between the corners; subtract those already there. If all posts are on one line, walk only one chain.

## Writing The Solution

Read the input, call `postsToAdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:evenly-spaced-boundary-posts-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the strict hull and losing the middle posts, or counting a flat set of posts twice.

**On a lattice segment, equal spacing is a gcd question.**
