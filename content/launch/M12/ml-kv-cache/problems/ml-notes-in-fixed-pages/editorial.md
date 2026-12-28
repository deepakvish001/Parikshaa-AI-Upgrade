## Problem

**Run the events on a pool of equal blocks and report used blocks, wasted slots and refused events.**

```text
Input   Output
1       2 2 3 4 4 3
4 4 6   2 2 3 4 4 3
0 1 6   1
1 1 2
2 2 1
2 1 3
0 3 2
3 2 0
```

The fork costs nothing. The first write into the shared half-full block costs one copy, and from then on both chats write into blocks of their own.

## Understand The Problem

- A shared block counts once, both as used and for its empty slots.
- A refused event leaves everything as it was, also when half of it would have fitted.
- After all other chats have left a block, its last user may write into it without a copy.

> **Note:** Without blocks a server must reserve room for the longest answer each chat might give. With blocks the waste is less than one block for each chat.

## Coming Up With The Solution

### Example 1: two chats in blocks of four

Chat 1 has 5 tokens: blocks of 4 and 1, waste 3. Chat 2 forks: still 2 blocks. Chat 2 grows by 4: it copies the block with 1 token, fills it up to 4 and puts 1 token in a fresh block. Now 4 blocks hold 4, 1, 4 and 1 tokens, waste 6.

**Why this example?** One grow needs a block for the copy and one more for the rest.

### Brute force

Go through the blocks of every chat after each event and count the different ones. With thousands of forks of a long chat that is tens of millions of steps for each event.

### Optimal

Keep a use count for each block, a list of free blocks and the number of stored tokens. A grow first works out `room` in the last block, whether a copy is needed, and how many blocks the rest takes. Only if all of that fits does it change anything. A fork adds 1 to the counts of a chat's blocks in one array step; a free takes 1 off and returns the blocks that reach 0. Waste is used blocks times `B` minus stored tokens.

## Writing The Solution

Read the input, call `run_pool`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e * P) in fast array steps and the extra space is O(P + total blocks of all chats).

Common mistake: Checking the room for the new tokens but not for the copy. With one free block both seem to fit, and the pool gives out a block it does not have.

**Share while you only read; copy just before the first write.**
