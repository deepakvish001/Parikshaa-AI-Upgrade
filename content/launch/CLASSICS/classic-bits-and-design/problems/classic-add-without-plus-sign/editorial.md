## Problem

**Add each pair of signed integers using only bit operations.**

```text
Input   Output
2       12
5 7     12
9 3
```

For 5 and 7 the sum without carry is 2 and the carry is 10. Then 8 and 4, then 12 and 0. The carry is 0, so the sum is 12.

## Understand The Problem

- Each line is one independent pair.
- A negative number is a refund and is stored in two's complement.
- The sum always fits in a 32 bit signed integer.

> **Note:** Writing `a + b` passes the tests but misses the question. The adding function must use bit operations only.

## Coming Up With The Solution

### Example 1: adding 6 and 3

6 is 110 and 3 is 011. XOR gives 101, which is 5. AND gives 010, and shifted left it is 100, which is 4. Now add 5 and 4: XOR gives 1, the carry is 1000. Next 1 and 8: XOR gives 9 and the carry is 0. The answer is 9.

**Why this example?** The carry appears twice, which shows why one round is not enough.

### Brute force

Take the 32 bits one at a time, and keep a single carry bit, just like a sum on paper. It is correct and costs 32 steps for every pair.

### Optimal

Do all 32 bit positions at once. `a ^ b` is the sum of every position when carries are ignored. `a & b` marks the positions that make a carry, and shifting left moves each carry to its place. Replace the pair with these two numbers; their total has not changed. Each round pushes the lowest carry higher, so after at most 32 rounds the carry is 0. Two's complement makes negatives work with no special case in 32 bit languages. Python integers have no fixed width, so mask to 32 bits and convert back at the end.

## Writing The Solution

Read the input, call `addFares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-add-without-plus-sign-run]]

The time complexity is O(32) per pair and the extra space is O(1).

Common mistake: forgetting the mask in Python, where a negative carry then grows for ever.

**Sum is XOR, carry is AND shifted by one.**
