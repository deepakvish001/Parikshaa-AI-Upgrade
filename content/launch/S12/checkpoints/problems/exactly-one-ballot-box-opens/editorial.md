## Problem

**Count the blocks of keys that can make exactly one of two codes by XOR.**

```text
Input     Output
4 3 5     3
4 1 2 8
```

With keys 4, 1, 2, 8 and codes 3 and 5, the blocks 1..2, 2..3 and 2..4 make only one of the codes.

## Understand The Problem

- A block may use any non-empty subset of its keys.
- A longer block with the same right end can do everything a shorter one can.
- Code 0 needs keys that cancel each other.

> **Note:** Both codes are handled the same way, except 0, which has no subset to reduce to.

## Coming Up With The Solution

### Example 1: repeated keys

Keys 1, 2, 1 and code 2. At right end 3 the basis holds 1 from position 3 and 2 from position 2. Code 2 uses only position 2, so blocks starting at 1 or 2 work.

**Why this example?** The newer copy of 1 replaces the older one, which keeps the left ends as large as possible.

### Brute force

Start at every left end and extend. 80000 clerks give 3.2 billion blocks.

### Optimal

For a right end, keep in each bit slot the newest possible vector: when a newer one arrives, swap it in and push the older one down. Then a code can be made from l..r if reducing it uses only vectors at positions at least l. So the largest l is the smallest position used. For code 0, every vector that reduces to nothing marks a cancelling group, and its position is that group's start; keep the maximum. The blocks opening exactly one box number the difference of the two left ends.

## Writing The Solution

Read the input, call `oneBoxBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-one-ballot-box-opens-run]]

The time complexity is O(30 · n) and the extra space is O(30).

Common mistake: counting code 0 as always possible, or keeping the first vector of a slot.

**A basis that prefers newer vectors answers every suffix at once.**
