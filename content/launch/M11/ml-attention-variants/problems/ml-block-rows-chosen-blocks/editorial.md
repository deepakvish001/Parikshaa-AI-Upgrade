## Problem

**Give every token the softmax mean over the tokens of the blocks its own block may hear, without the full table.**

```text
Input         Output
1             35.000000
7 1 1 2 1 3   35.000000
0             35.000000
0             35.000000
0             40.000000
0             40.000000
0             42.000000
0
0
1
1
1
1
1
1
1
10
20
30
40
50
60
70
0 2
3 0
0 2
```

The first block is also the neighbour of block 1, and the pair `0 2` stands there twice, yet each block counts once, so the plain means are 35, 40 and 42.

## Understand The Problem

- The rules speak of blocks, and all tokens of one block share the same answer to "who is heard".
- The last block may be short, so its end is `n` and not a multiple of `b`.
- A pair is one-way, and the first blocks are heard by all but do not hear all.

> **Note:** With few heard blocks the work grows in step with the length of the text.

## Coming Up With The Solution

### Example 1: eight tokens in blocks of two

Queries are 0, values are 1 to 8, and `g` is 1. Block 0 hears blocks 0 and 1: the mean of 1, 2, 3, 4 is 2.5. Block 3 hears blocks 0, 2 and 3: 29 / 6 = 4.833333. If block 0 were counted twice for itself, its mean would drop to 13 / 6 = 2.166667.

**Why this example?** Block 0 is named twice, as itself and as a first block, so the example shows what a double count does.

### Brute force

Test the three rules for all pairs of tokens. For 7,000 tokens that is 49 million pairs, and a table of them needs 392 MB, over the limit.

### Optimal

Handle one block at a time. Put `i - 1`, `i`, `i + 1`, the first `g` numbers and the extra numbers into a set, and drop those outside the text. Join their token positions into one index array. The block's queries times those keys give a small score table; subtract each row's maximum, take `exp`, divide by the row sum and multiply by the chosen values.

## Writing The Solution

Read the input, call `chosen_block_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S · (d + m)), S being the number of heard pairs and the extra space is O(n · (d + m)) and one small table a block.

Common mistake: Adding up the three kinds of blocks one after another. A block named twice then gets double weight in the softmax.

**First settle the set of heard blocks, then do ordinary attention on that small set.**
