## Problem

**From post s, find the first r where the sum of cars minus the largest post reaches x, with updates.**

```text
Input       Output
5 4         3
4 2 5 1 3   5
2 1 5       -1
1 3 0
2 1 5
2 4 10
```

For the first request, posts 1 to 3 give `4 + 2 + 5 - 5 = 6`, while posts 1 to 2 give only `2`.

## Understand The Problem

- Type 1 replaces a value; it does not add to it.
- The reserve is the largest post among those visited, so it can change as `r` grows.
- With one post visited the convoy gets 0 cars.

> **Note:** Adding a post with `y` cars raises the sum by `y` and the maximum by at most `y`, so the gain never falls.

## Coming Up With The Solution

### Example 1: the reserve moves

Posts `3, 7, 1`. After one post the gain is 0, after two it is `10 - 7 = 3`, after three it is `11 - 7 = 4`. So `x = 4` needs `r = 3`.

**Why this example?** The reserve jumps from post 1 to post 2, yet the gain only rises.

### Brute force

Walk right from `s` for every request. With 30000 posts and 30000 requests that is billions of steps.

### Optimal

Each segment tree node stores the sum and the maximum of its block. Go over the blocks that cover `[s, n]` from left to right, carrying the sum and maximum so far. A block can be tested in one step: its sum is added and the maximum is the larger one. If the test fails, take the whole block; if it passes, the answer is inside, so go down, left child first. Both phases cost `O(log n)`.

## Writing The Solution

Read the input, call `convoyEnds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:convoy-cars-until-enough-spare-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: subtracting only the block's own maximum and forgetting the larger post already collected.

**A monotone prefix condition can be searched in one walk down the tree.**
