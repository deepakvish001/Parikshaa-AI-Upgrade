## Problem

**Share the offcuts in two bundles so that the smaller bundle code is as large as possible.**

```text
Input   Output
2       3
3 7
```

The total is `3 ^ 7 = 4`. A bundle with code 3 leaves 7 for the other joiner, and the smaller one is 3. No subset with a 0 at bit 2 is larger.

## Understand The Problem

- One bundle is any subset; its code is `x`.
- The other bundle then has code `x ^ T`, where `T` is the XOR of everything.
- Only the value `min(x, x ^ T)` matters.

> **Note:** The codes reach `2^60`, so use 64 bit integers.

## Coming Up With The Solution

### Example 1: a total with one high bit

Take codes 9, 12 and 1, with total 4. Subset XORs are 0, 1, 4, 5, 8, 9, 12, 13. Those with 0 at bit 2 are 0, 1, 8, 9, so the answer is 9, whose partner is 13.

**Why this example?** The best value 9 needs one code with the critical bit left out, and the other codes can still be used.

### Brute force

Try all `2^n` ways of sharing. It stops being possible long before 40000 offcuts.

### Optimal

`x` and `x ^ T` first differ at the top bit of `T`, so the smaller one has 0 there. Every smaller value is such a subset XOR, so we want the largest subset XOR with that bit 0. Pick one code with the bit as a pivot and XOR it into every other code with the bit. The new codes span exactly the wanted set. Build a basis of them and take the maximum from the top. If `T` is 0 there is nothing to clear.

## Writing The Solution

Read the input, call `bestWeakerBundle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stronger-weaker-stack-split-run]]

The time complexity is O(n · 60) and the extra space is O(60).

Common mistake: deleting the codes that have the bit. Two of them together clear it and may give the answer.

**To force a bit to 0 in a XOR span, eliminate that bit first.**
