## Problem

**Count the ways to cut the row into three blocks of equal XOR, with at least k rockets in the middle block.**

```text
Input       Output
5 2         1
6 2 4 5 3
```

The XOR of all five codes is 6. The first block must be [6], and the second must end where the prefix XOR is 0, which is after the third rocket. So there is one way.

## Understand The Problem

- A block's colour is the XOR of its codes.
- Three equal colours `c` give a total of `c ^ c ^ c = c`, so `c` is the total.
- The middle block needs `k` rockets; the other two need one.

> **Note:** XOR of a block is the XOR of two prefix values, so the cuts only care about prefixes.

## Coming Up With The Solution

### Example 1: a row with total zero

Take 0, 0, 0, 0 with k = 1. The total is 0 and the prefix after each rocket is 0. The two cuts can be any two of the three gaps, so there are 3 ways. With k = 2 only one way is left, the first and third gap.

**Why this example?** A zero total makes many cuts work, and the limit k removes some of them.

### Brute force

Try every pair of cuts and XOR the blocks. With 80000 rockets there are about 3 billion pairs, too slow.

### Optimal

Let `T` be the XOR of the row and `P` the prefix XOR. Every block has XOR `T`, so the first cut `i` needs `P[i] = T` and the second cut `j` needs `P[j] = T ^ T = 0`, with `j − i ≥ k` and `j < n`. Move `j` from left to right. A counter gains one when the prefix `k` places behind equals `T`. When `P[j] = 0`, add the counter.

## Writing The Solution

Read the input, call `countShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-firework-shows-same-colo-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: letting `j` reach `n`, which leaves the last show empty, or keeping the answer in 32 bits.

**Equal-XOR parts turn into fixed prefix values at the cuts.**
