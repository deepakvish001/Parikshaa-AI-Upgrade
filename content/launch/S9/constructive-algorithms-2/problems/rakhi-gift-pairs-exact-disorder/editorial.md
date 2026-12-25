## Problem

**Make exactly m disjoint swaps on a line of n so that the number of wrong order pairs is exactly k.**

```text
Input   Output
1       5 3 2 4 1
5 2 8
```

In `5 3 2 4 1` box 5 is ahead of four smaller ones, box 3 is ahead of two, box 2 of one and box 4 of one. That is 8 pairs.

## Understand The Problem

- The answer is a permutation that is its own inverse, with `n - 2m` fixed places.
- `k` can reach 10 billion in the input, so use 64-bit numbers.
- There can be many right lines; print any one.

> **Note:** One swap of places `L` apart puts exactly `2L - 1` pairs in the wrong order.

## Coming Up With The Solution

### Example 1: two swaps on four places

Swaps (1,2) and (3,4) give muddle 2. Swaps (1,4) and (2,3) give 6. To get 4, the two arcs must cross: (1,3) and (2,4), which is the line `3 4 1 2`.

**Why this example?** With no spare place, arcs that do not cross cannot make 4.

### Brute force

Try every arrangement of the boxes and count. Even 15 friends are already too many.

### Optimal

Draw swaps as arcs. If arcs never cross, the muddle is the sum of `2L - 1`, so we need a total length `S = (k + m) / 2`. Read the line as brackets. Adjacent pairs `()()` give `S = m`, and shifting one bracket by one place changes `S` by 1, up to `m(n - m)`. So `k` must have the parity of `m` and lie from `m` to `m(2n - 2m - 1)`. When all brackets fill the line, `S` has the parity of `m`. Then build `S + 1` and make one nested pair `((` cross, which removes 2.

## Writing The Solution

Read the input, call `swapGifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rakhi-gift-pairs-exact-disorde-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: thinking that arcs without crossings are enough. They fail for half the values when nobody keeps a box.

**Build with the simple family first, then keep one local move that fixes the missing class.**
