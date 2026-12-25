## Problem

**Fill two bags, each with a block of neighbouring parcels of weight `t`, using as few parcels as possible.**

```text
Input       Output
5 5         3
2 3 4 1 5
```

With `t = 5` the good blocks are 2 3, 4 1 and 5. The block 5 has one parcel, and one block of two can sit beside it, so the answer is 3.

## Understand The Problem

- A bag takes neighbouring parcels only.
- The two blocks may touch, but they may not share a parcel.
- The answer counts parcels, or it is -1.

> **Note:** All weights are positive, so a longer block is always heavier. That is why a window that only moves forward finds every good block.

## Coming Up With The Solution

### Example 1: the shortest block is a trap

Take `t = 10` and weights 1, 1, 8, 2, 7, 1. The good blocks are 1 1 8, 8 2 and 2 7 1. The block 8 2 is shortest, but it shares a parcel with each of the others. The answer uses the two long blocks: 6 parcels.

**Why this example?** Choosing the shortest block first gives -1 here, which is wrong.

### Brute force

Find every good block, then try every pair that shares no parcel. With 100000 parcels of weight `t` there are about 5 billion pairs.

### Optimal

Move the right end of a window. While the window is too heavy, move the left end. When the sum is `t` you have a good block from `left` to `right`. Its best partner on the left is the shortest good block ending before `left`, which is stored in `best[left - 1]`. Then update the shortest length seen and store it in `best[right]`.

## Writing The Solution

Read the input, call `twoBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-exact-weight-mail-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining the two shortest blocks without checking that they are separate.

**For two separate blocks, fix the right one and remember the best left one for every place.**
