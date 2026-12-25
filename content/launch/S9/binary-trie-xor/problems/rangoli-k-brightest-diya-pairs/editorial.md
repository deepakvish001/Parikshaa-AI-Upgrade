## Problem

**Add up the k largest XOR values among all pairs of different diyas.**

```text
Input     Output
4 4       22
5 1 6 2
```

The pair values are 7, 7, 4, 4, 3 and 3, and the four largest give 22.

## Understand The Problem

- A pair is used at most once, but a diya can be in many pairs.
- There are up to 450 million pairs, so they cannot be listed.
- The total can be near 5 times 10^17.

> **Note:** Many pairs can tie with the k-th one; take only as many of them as are still needed.

## Coming Up With The Solution

### Example 1: two strips on three diyas

Codes 1, 3, 4 and k = 2, so 4 ordered pairs are needed. At bit 2, the pairs with 4 give a 1: that is 4 ordered pairs, enough, so T starts with 4. At bit 1 only (3, 4) also gets a 1: 2 ordered pairs, too few, so they are taken with sum 14 and 2 remain. At bit 0 the pair (1, 4) gives 5, enough for the last 2. The sum over both orders is 14 + 10 = 24, and half of it is 12.

**Why this example?** It takes a group of bright pairs on one bit and then fills the rest at the exact k-th value.

### Brute force

Make all XOR values and sort them. For 30000 diyas that is 450 million values, too much for time and memory.

### Optimal

Sort the codes, so codes with equal upper bits form a block. For every block keep the block of partners that gives the bits fixed so far. On the next bit both split into a 0 part and a 1 part, which gives the pairs that get a 1 and the pairs that get a 0. If the 1 pairs are at least as many as still needed, the k-th value has this bit. If not, all of them belong to the answer: count, for every lower bit, how many of these pairs differ there, using prefix counts of ones. Each pair is met from both ends, so ask for 2k and halve at the end.

## Writing The Solution

Read the input, call `brightestPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-k-brightest-diya-pairs-run]]

The time complexity is O(30² · n) and the extra space is O(30 · n).

Common mistake: adding every pair that equals the k-th value.

**To sum the top k, find the k-th bit by bit and add each rejected bright group whole.**
