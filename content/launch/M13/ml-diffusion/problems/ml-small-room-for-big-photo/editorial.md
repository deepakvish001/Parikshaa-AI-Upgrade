## Problem

**Count the small block, its tokens on every level, the attention memory and the batch that fits, for photos of many sizes.**

```text
Input                  Output
1                      13 8 43.269231 28 8 256 390
2 8 4 2 2 2 2 100000   64 64 48.000000 1024 256 262144 0
0 1
100 60
512 512
```

100 by 60 with `f = 8` becomes 13 by 8. Level 1 is 7 by 4, which 2 by 2 squares cover with 4 by 2 tokens, so 8. Two heads keep 64 numbers of 2 bytes: 256.

## Understand The Problem

- `saved` uses the real sides of the photo, not the longer ones after padding.
- Every level starts from the rounded sides of the level before it.
- A level with `blocks[i] = 0` still has tokens in the answer but no memory.

> **Note:** Doubling both sides makes the memory 16 times as big, so the first level with attention usually decides everything.

## Coming Up With The Solution

### Example 1: a wedding photo

A photo of 20 by 12 with `f = 4`, `z = 2`, `p = 1`, one head of 1 byte, one layer on each of 2 levels. The block is 5 by 3, saved is 720 / 30 = 24. Tokens are 15, then 3 times 2 = 6. Memory is 225 + 36 = 261.

**Why this example?** Both sides turn odd, so the halving has to round up.

### Brute force

Go photo by photo and level by level with whole-number division and a check of the remainder. It is right, and slow only because Python loops over thousands of photos.

### Optimal

Hold all sides in one array of shape `(N, 2)`. `(a + b - 1) // b` rounds up without floats. For each level take the product of the two side counts as tokens, then halve. A matrix product of the squared tokens with `blocks` adds the layers, and `heads * size` turns it into bytes. Whole division of `room` by that gives the batch.

## Writing The Solution

Read the input, call `photo_room`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N · L) and the extra space is O(N · L).

Common mistake: Rounding down at one of the three places. With sides that are powers of two nothing shows; a photo of 1000 by 700 gives the wrong size.

**Round up at every cut, and remember that attention pays for tokens squared.**
