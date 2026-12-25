## Problem

**Add `XOR × XOR` over all blocks, modulo 1000000007.**

```text
Input   Output
2       14
1 2
```

In sample 1 the three blocks mix to 1, 2 and 3, with glows 1, 4 and 9.

## Understand The Problem

- A block is given by its first and last bulb.
- Its mix is the XOR of two prefix XORs.
- The codes are below `2^30`.

> **Note:** The counting of each bit on its own is not enough, because a square ties bits together.

## Coming Up With The Solution

### Example 1: a square opened into bits

`X = 5` has bits 0 and 2. Its square is `(1 + 4) × (1 + 4) = 1 + 4 + 4 + 16 = 25`. The terms are the pairs (0,0), (0,2), (2,0) and (2,2).

**Why this example?** Every term needs only two bits of `X`, so each pair can be counted alone.

### Brute force

Try every block and square its XOR. There are about 5 billion blocks.

### Optimal

With prefix XORs `P`, a block is a pair of prefixes and its mix is `P_l ^ P_r`. The square is the sum of `2^(i+j)` over ordered bit pairs `(i, j)` both set in the mix. Fix `i` and `j`, and put the `n + 1` prefixes into 4 classes by these two bits. The mix has both bits set exactly when the two prefixes differ in both, so the count is `n00·n11 + n01·n10`. For `i = j` this is zeros times ones. There are 465 pairs with `i ≤ j`; count those with `i < j` twice.

## Writing The Solution

Read the input, call `glowBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diwali-light-strip-squared-glo-run]]

The time complexity is O(900·n) and the extra space is O(n).

Common mistake: adding each bit alone with weight `4^b`. The cross terms go missing.

**A square needs pairs of bits, not single bits.**
