## Problem

**Find the smallest `x` such that all values XOR `x` rise strictly to a peak and then fall strictly.**

```text
Input        Output
5            4
4 5 1 13 3
```

In sample 1 the code 4 gives 0, 1, 5, 9, 7. Every step up to 9 rises and the last step falls. No smaller code does this.

## Understand The Problem

- The same `x` is used on every bulb.
- The peak may be the first or the last bulb.
- Equal neighbours stay equal for every `x`.

> **Note:** The smallest code never needs a bit above the highest bit of the values.

## Coming Up With The Solution

### Example 1: one forced bit at a time

Take 2, 7, 4. In 2 and 7 the highest differing bit is bit 2, and 2 has 0 there. So "rise" forces bit 2 of x to 0, and "fall" forces it to 1. In 7 and 4 the highest differing bit is bit 1, and 7 has 1 there: rise forces 1, fall forces 0. With the peak in the middle both forced values are 0, so x is 0.

**Why this example?** It shows how every pair speaks about exactly one bit.

### Brute force

Try every code and check the row. With values up to `10^9` that is about 10^9 codes of 70000 bulbs each.

### Optimal

For neighbours `a` and `b`, let bit `k` be their highest differing bit. `a ^ x < b ^ x` holds exactly when bit `k` of `x` equals bit `k` of `a`. For a peak at `p`, pairs before `p` must rise and pairs from `p` must fall. Build the forced-1 and forced-0 masks for prefixes while moving right, and for suffixes beforehand. A peak works if the two joined masks do not overlap, and its smallest code is the forced-1 mask. Take the minimum over peaks.

## Writing The Solution

Read the input, call `hillCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-lights-one-code-hill-show-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the first peak that works. A later peak can need fewer bits.

**Comparing after XOR is a question about one bit only.**
