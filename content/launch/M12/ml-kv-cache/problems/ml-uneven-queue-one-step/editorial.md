## Problem

**Do one decoding step for many chats of different length in one shared cache, leaving stopped chats alone.**

```text
Input         Output
1             3 4.500000
2 1 1 3       4 3.750000
1
2
6
0
1
1
1
1 2 0 1 2
3 1 2 2 1 0
```

Chat 1 grows from 1 to 3 slots and chat 2 from 3 to 4. With equal weights each output is the mean of the row's own real slots, and nothing of the junk is in it.

## Understand The Problem

- The new key is written first, so a token also attends to itself.
- `lens` differs by row, and so do the write place and the hidden part.
- A stopped row returns zeros, and its cache is not touched.

> **Note:** Hiding a slot must happen before the softmax. Setting its weight to 0 afterwards leaves a sum below 1.

## Coming Up With The Solution

### Example 1: two chats of length 1 and 3

Say both run. The new keys go to slot 1 of row 1 and slot 3 of row 2. The lengths are now 2 and 4, so we read 4 slots of both rows. In row 1 the slots 2 and 3 are junk and get minus infinity; in row 2 all four are real.

**Why this example?** One table of true and false replaces a loop over the rows.

### Brute force

Take each chat alone and add up over slots, heads and numbers. With 200 chats, 100 steps and hundreds of slots that is tens of millions of products: very slow in plain Python.

### Optimal

Take the numbers of the active rows. Write with the pair of index arrays `rows` and `lens[rows]`, then raise these lengths. Cut the cache at the longest active row. Reshape to rows, slots, heads, width and move the heads forward, so one matrix product gives the scores of all rows and heads. Hide the slots beyond each length, use the softmax with the largest score taken off, mix the values, join the heads and multiply by `Wo`.

## Writing The Solution

Read the input, call `one_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(active rows * T * d) a step, in array form and the extra space is O(active rows * T * d).

Common mistake: Writing all new keys at one common slot. It works when all prompts are equally long, and fails silently as soon as they are not.

**Every row has its own end: write there, and hide everything behind it.**
