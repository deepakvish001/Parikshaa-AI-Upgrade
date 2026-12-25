## Problem

**Pull out at most k posts so that the closest remaining pair is as far apart as possible.**

```text
Input   Output
5 2     25
0 0
0 0
5 0
10 0
10 0
```

The two doubled points force a distance of 0, so both removals are spent on them. The posts left are 5 apart, and the answer is 25.

## Understand The Problem

- Posts may share a point, which gives distance 0.
- The answer is a squared distance, so it is a whole number.
- Pulling out more posts never makes the closest gap smaller.

> **Note:** Using exactly k removals is therefore as good as using at most k.

## Coming Up With The Solution

### Example 1: a chain of three close posts

Posts on a line at 0, 2, 3 and 20, with k = 1. The closest pair is 2 and 3. Pulling out 2 leaves gaps 3 and 17, so the value is 3. Pulling out 3 leaves gaps 2 and 18, so the value is 2. The answer is 9, the square of 3.

**Why this example?** The two posts of the closest pair give different results, so a fixed choice is wrong.

### Brute force

Try every set of k posts and compare all remaining pairs. With 10000 posts this is far beyond any limit.

### Optimal

If both posts of the closest pair stay, the value cannot rise above their distance. So a better answer must remove one of them. Try the first, then the second, each with one removal less, and keep the largest closest distance met. With k at most 3 the tree has at most 15 nodes. In each node run a fast closest pair, by divide and conquer or by a sweep that keeps only nearby posts, on the posts still standing. Sort once and filter.

## Writing The Solution

Read the input, call `widestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pull-out-crowded-posts-run]]

The time complexity is O(2^k · n log n) and the extra space is O(n).

Common mistake: removing whichever post of the pair comes first, or comparing all pairs inside each node.

**When a bad pair must be broken, branch on which of the two goes.**
