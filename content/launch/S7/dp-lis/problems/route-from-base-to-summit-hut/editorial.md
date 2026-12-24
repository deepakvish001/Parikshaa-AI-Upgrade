## Problem

**Print the longest rising route from post 1 to post n, breaking ties by smaller post numbers.**

```text
Input         Output
6             4
2 7 3 4 1 8   1 3 4 6
```

From 2 the route goes 3, 4 and then 8. Choosing 7 first would give only 2, 7, 8.

## Understand The Problem

- Both post 1 and post `n` are part of every route.
- You print post numbers, not heights.
- Heights must rise strictly from halt to halt.

> **Note:** A route exists for `n > 1` exactly when post `n` is higher than post 1.

## Coming Up With The Solution

### Example 1: two routes of the same size

Heights 1, 5, 2, 6, 3, 9. The values from the back are reach 4, 3, 3, 2, 2, 1. After post 1 we need 3: post 2 (height 5) has it. Then we need 2: post 4 (height 6). Then post 6. The route is 1 2 4 6.

**Why this example?** Heights 1, 2, 3, 9 are just as long, but post 2 comes before post 3, so the first route wins.

### Brute force

Try every set of middle posts and keep the longest rising one. This doubles with each post.

### Optimal

First find, for every post, how long a rising route from it to the hut can be. Scanning from the back with a binary search does this. Then build the answer from the front: take the earliest post that is higher and has exactly the needed length. Taking it early can never lose length.

## Writing The Solution

Read the input, call `bestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:route-from-base-to-summit-hut-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: finding the longest rising chain anywhere and then adding the two end posts, which may break the order of heights.

**To get the smallest positions, first learn what each position can still reach.**
