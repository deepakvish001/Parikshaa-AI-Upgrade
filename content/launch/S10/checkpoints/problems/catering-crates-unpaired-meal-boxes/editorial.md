## Problem

**Add up, over every block, how many dishes appear an odd number of times.**

```text
Input       Output
5           17
1 2 1 2 1
```

In `1 2 1 2 1` dish 1 is odd in 9 blocks and dish 2 in 8, so the sum is 17.

## Understand The Problem

- A block is a stretch of neighbouring boxes.
- Each dish adds at most 1 to one block.
- The sum can pass 32 bits.

> **Note:** A dish appearing twice in a block adds nothing.

## Coming Up With The Solution

### Example 1: one dish seen twice

Take `5 6 5`. For dish 5 the prefix counts are 0, 1, 1, 2: two odd, two even, so 4 blocks. For dish 6 they are 0, 0, 1, 1, so again 4. The sum is 8.

**Why this example?** It shows how the empty prefix takes part.

### Brute force

Grow a block from every start and keep the odd dishes in a set. That is about 5 billion blocks.

### Optimal

Turn the question around and add per dish. The count in a block is the difference of two prefix counts, so it is odd when one prefix is odd and the other even. With k odd prefixes among n+1, there are k(n+1-k) such blocks. The odd prefixes come in stretches, from the 1st copy to the 2nd, from the 3rd to the 4th, and so on.

## Writing The Solution

Read the input, call `loneTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:catering-crates-unpaired-meal-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the empty prefix, which makes n+1 prefixes, not n.

**When a sum runs over all blocks, ask what one value adds.**
