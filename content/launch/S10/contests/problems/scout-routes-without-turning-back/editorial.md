## Problem

**Count routes of T trails from s to t that never go straight back.**

```text
Input       Output
4 5 1 1 3   4
1 2
2 3
3 4
4 1
1 3
```

The four routes of 3 trails from post 1 back to post 1 are the two triangles, each in two directions.

## Understand The Problem

- A route is its list of posts.
- Only the trail just used is forbidden, for one step.
- T is up to 10^18, so the steps cannot be walked one by one.

> **Note:** A trail direction state is correct, but there are too many of them.

## Coming Up With The Solution

### Example 1: a star

A center with three trails. From the center, two steps back to the center are impossible: A·A counts 3, and D takes away all 3. From a leaf, two steps reach the two other leaves.

**Why this example?** It shows exactly which walks the subtraction removes.

### Brute force

Step T times over pairs of posts. T is far too large. A matrix on the 870 trail directions is too large as well.

### Optimal

Let W[k] count the allowed routes of k trails. A·W[k-1] picks a first step and then an allowed route; the bad ones are those whose route goes straight back. For k ≥ 3 there are (deg - 1) · W[k-2] of them per post, and for k = 2 there are deg. So W[k] = A·W[k-1] - (D - I)·W[k-2]. Keep the column of t for two lengths in one vector of size 2n and raise the matrix to the power T - 2.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scout-routes-without-turning-b-run]]

The time complexity is O(n^3 log T) and the extra space is O(n^2).

Common mistake: Using the general rule for k = 2 as well. There the whole degree must be taken away.

**Forbidding a U-turn needs only the two last layers, not a state per trail.**
