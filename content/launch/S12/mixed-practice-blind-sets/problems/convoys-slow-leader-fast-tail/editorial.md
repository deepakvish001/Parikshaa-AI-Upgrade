## Problem

**Count the ways to cut the line into groups whose first boat is slowest and whose last boat is fastest.**

```text
Input     Output
4         8
1 2 3 4
```

With rising speeds 1, 2, 3, 4 every group of neighbours is fine, so each of the three gaps is free and there are 8 ways.

## Understand The Problem

- A convoy is a block of neighbouring boats.
- Ties are allowed at both ends.
- Only the first and last boats matter, compared with everyone inside.

> **Note:** A single boat is always a valid convoy, so the answer is never zero before the modulus.

## Coming Up With The Solution

### Example 1: a dip in the middle

Take speeds 2, 4, 1, 3. Boat 1 alone gives 1 way. Boat 2 may join boat 1 or not, so 2 ways. Boat 3 is slower than both, so it must be alone as a last boat: 2 ways. Boat 4 may join boat 3, so 4 ways.

**Why this example?** The slow third boat shows how one boat removes many possible leaders at once.

### Brute force

Try all `2^(n−1)` cut sets and check each group. It is only usable for tiny lines.

### Optimal

Let `ways[r]` count the first `r` boats. The last convoy is `l..r`. Boat `r` must be a fastest, so `l` lies after the last strictly faster boat before `r`. Boat `l` must be a slowest, so no boat in `l..r` is slower than `s_l`. Those `l` are exactly the boats left on a stack of non-decreasing speeds. So add `ways[l−1]` over the stack entries after the wall. Keep prefix sums along the stack and binary search the wall. Both stacks push and pop each boat once.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:convoys-slow-leader-fast-tail-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping equal speeds. An equally slow leader and an equally fast tail are allowed.

**When a part needs its end to be its minimum or maximum, think of monotonic stacks.**
