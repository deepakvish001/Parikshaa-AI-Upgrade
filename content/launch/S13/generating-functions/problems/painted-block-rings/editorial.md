## Problem

**From the number of chains of each length, find the number of painted rings of each length.**

```text
Input     Output
4 3       0 6 24 54
1 2 3 5
```

The record means one block of length 1 and one of length 2. For length 2, only two short blocks are allowed, and they have 3 · 2 paintings.

## Understand The Problem

- `T_i` counts rows of blocks without paint.
- The places of a ring are numbered, so a turned ring is a new ring.
- A ring of one block is never allowed.

> **Note:** The kinds are only known modulo the prime, and that is enough.

## Coming Up With The Solution

### Example 1: one kind of length 1, one kind of length 3, two paints

Take length 4. Four short blocks have 2 paintings. One short and one long block can lie in 4 ways, with 2 paintings each, so 8. The answer is 10.

**Why this example?** The two blocks have different lengths, so you see that every start counts.

### Brute force

Find the kinds one length at a time, then build rings block by block. That is about 5 billion steps for n = 50000.

### Optimal

Let C be the series of the kinds. A chain is any row of blocks, so T = 1/(1 - C) and C = 1 - 1/T. In a ring, look at the block over place 1. If its length is l, it can lie there in l ways, which gives the series xC'. A ring of m blocks has q^m + (-1)^m q paintings, where q = k - 1. Add over all m: the rest of the ring is q/(1 - qC) - q/(1 + C). So you need three inverses and one product.

## Writing The Solution

Read the input, call `countRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:painted-block-rings-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the factor l. Then you only count rings in which a block starts at place 1.

**The inverse of the series of rows gives back the single blocks.**
