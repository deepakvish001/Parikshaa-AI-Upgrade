## Problem

**For each request, say how many of its first blocks are already stored in a tree that holds at most `C` blocks.**

```text
Input           Output
1               0 1 2 1 0
5 2 3           3
5 1 2 3 4 5
4 1 2 7 8
6 1 2 3 4 9 9
4 1 2 7 8
2 9 9
```

The third request keeps its own path of two blocks and pushes out `7 8` to make room for its third one. That is why request 4 has only one hit.

## Understand The Problem

- The hit count stops at the first missing block; later ones cannot be used.
- Finding a block renews its last use, just like putting it in.
- The blocks of the current request are never removed while it is served.

> **Note:** On a real server a hit means that this part of the prompt need not be read again, so the first word of the answer comes sooner.

## Coming Up With The Solution

### Example 1: a tree of three blocks, one token each

Requests `1 2`, then `1 3`: the tree holds 1, 2, 3. Request `4` needs room. The leaves are 2 (last use 1) and 3 (last use 2), so 2 goes. Request `5` removes 3, and now 1 is a leaf with last use 2, while 4 has last use 3.

**Why this example?** A block can become a leaf long after it was last used.

### Brute force

Store every opening whole and look through all of them for the oldest leaf. With 20,000 stored blocks and tens of thousands of removals that is billions of steps.

### Optimal

Give each stored block a number and look children up by parent number and tokens. For removals keep a heap of (last use, block). A pair goes in when a request ends at a leaf, and when a removal turns a parent into a leaf. When a pair comes out, use it only if the block still exists, is still a leaf and has the same last use. Blocks of the current path have the current number as last use, so no older pair of theirs is valid.

## Writing The Solution

Read the input, call `shared_hits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length + blocks * log blocks) and the extra space is O(total blocks).

Common mistake: Removing the oldest block without looking below it. Its children stay in memory but can never be reached again.

**In a tree of openings, prune from the tips and renew the whole path.**
