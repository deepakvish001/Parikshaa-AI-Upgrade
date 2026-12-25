## Problem

**Find the largest total price of a list of crops found in both diaries in the same order.**

```text
Input                                                  Output
1 1 10 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   10
abc
cab
```

The diaries are abc and cab. Both contain ab, which pays 2, and both contain c, which pays 10. No shared plan has both a, b and c in this order, so the answer is 10.

## Understand The Problem

- The plan keeps the order of both diaries, with gaps allowed.
- The payment adds the price of each crop in the plan.
- Each entry is used once at most.

> **Note:** Length no longer matters, only the total price.

## Coming Up With The Solution

### Example 1: a cheap pair against a dear one

Let s cost 2, m cost 3 and g cost 9, with diaries `gsm` and `smg`. The shared plan `sm` pays 5. The plan `g` alone pays 9. Nothing holds all three in one order, so 9 wins.

**Why this example?** The longer plan loses here, which is exactly what a method counting only length would get wrong.

### Brute force

Try every subset of the first diary and test it in the second. With 1500 entries that is impossible.

### Optimal

Let a cell hold the dearest plan made from the first `i` entries of `a` and the first `j` of `b`. The plan can skip the last entry of `a` (cell above) or of `b` (cell on the left). If the last two letters are equal it can also end with that pair: the diagonal cell plus the price. Take the largest of these choices. Two rows of memory are enough.

## Writing The Solution

Read the input, call `bestShared`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-farms-costly-crop-order-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: finding the longest shared plan and adding its prices. A short plan with one dear crop can pay much more.

**When matches have weights, the table must maximise the weight, not the length.**
