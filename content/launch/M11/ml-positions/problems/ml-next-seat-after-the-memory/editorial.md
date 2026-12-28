## Problem

**Read a text piece by piece with a cache and get exactly the outputs of one full pass.**

```text
Input           Output
1               10.000000
1 2 2 1 100 2   19.311335
1 1
1 0 1 0 10
0 2 0 1 20
```

Token 1 comes in a chunk of its own, yet it has seat 1, because one token is already in the cache. With seat 0 its scores would be 0 and 1.414, not -1.190 and 1.414.

## Understand The Problem

- `past` is the size of axis 1 of `cache_k`; it is 0 at the start.
- Values are never turned.
- The score table is `n` by `past + n`, so it is seldom square.

> **Note:** The score depends only on the distance between two seats. If a new chunk starts at 0 again, a word next to its neighbour looks as if it stood before it or far away.

## Coming Up With The Solution

### Example 1: a chunk of two after three

The cache holds 3 tokens and 2 new ones come. Their seats are 3 and 4. The first new token may use columns 0 to 3, the second columns 0 to 4. After the call the cache holds 5 keys, so the next token gets seat 5.

**Why this example?** It shows that the seats and the mask both start from the cache length.

### Brute force

Read the whole text again for every new token. For 1,500 tokens that repeats over a thousand passes to add one word at a time.

### Optimal

Take `past` from the cache. Turn the new queries and keys with seats `past` onward, join the keys and values, and score only the new rows. Block column `j` when `j > past + i`, subtract the largest score of the row and take softmax. Return the joined arrays as the new cache.

## Writing The Solution

Read the input, call `read_chunk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H n (past + n) d) for a chunk and the extra space is O(H n (past + n)).

Common mistake: Turning the joined keys at every call. The old ones then turn again and again, and nothing warns you: the shapes are all right.

**What is in the cache is finished; only the new tokens need a seat, and it comes after the memory.**
