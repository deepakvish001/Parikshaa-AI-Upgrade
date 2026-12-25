## Problem

**Count walks of `n` minutes in which no path is in progress at any multiple of `m`.**

```text
Input     Output
1 2 5 3   6
1 1 1
1 1 2
```

The first 3 minutes can be filled in 3 ways and the next 2 in 2 ways.

## Understand The Problem

- Paths take 1 to 5 minutes, so time matters, not the number of paths.
- The bell forbids a path that starts before a ring and ends after it.
- Both `n` and `m` can be 10^18.

> **Note:** The ring cuts the walk into independent pieces of `m` minutes, each from bed to bed.

## Coming Up With The Solution

### Example 1: one bed with two loops

With loops of 1 and 2 minutes, `m = 2` and `n = 4`, each period has 2 ways: two short loops or one long one. In all there are 4, while without the bell there are 5.

**Why this example?** It shows exactly which walk the bell removes.

### Brute force

Count arrivals minute by minute and skip paths that pass a ring. This costs `n` times the number of paths.

### Optimal

Split a path of `w` minutes into one choice and `w - 1` forced waiting steps, with states (bed, minutes left). This matrix `B` has size `5k`. A walk that starts and ends a period at a bed is read from the bed-to-bed block of `B^m`: everything that is still in the middle of a path is thrown away. That small block is one period. Raise it to `n` divided by `m`. The minutes left over come after the last ring, so multiply on the right by the block of `B^(n mod m)`.

## Writing The Solution

Read the input, call `bellWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-walks-between-temple-be-run]]

The time complexity is O((5k)³ · log(m + n) + k³ · log n) and the extra space is O((5k)²).

Common mistake: using `B^n` directly, which lets a path cross a ring, or multiplying the leftover first.

**To force a clean break, cut the matrix down to the clean states and power again.**
