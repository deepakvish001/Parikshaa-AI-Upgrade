## Problem

**Pick herbs with the largest total strength while the OR of their codes is at most `L`.**

```text
Input       Output
4 10        12
8 2 12 10
5 6 9 1
```

In binary `L` is 1010. Herbs with codes 1000, 0010 and 1010 stay inside it. Code 1100 is already larger than `L`.

## Understand The Problem

- The limit is on the number, not on each bit: code 7 is allowed when `L` is 8.
- Once a bit is in the tonic, herbs that use only allowed bits cost nothing extra.
- Strengths are positive, so take every herb that fits.

> **Note:** The total can pass 32 bits, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a limit of 12

`L = 12` is 1100. Try the mask 1100: herbs with codes 4, 8 and 12 fit. Turn off the bit of 8 and fill below it: 0111, which holds codes 1 to 7. Turn off the bit of 4 and fill below: 1011. These three masks are all we need.

**Why this example?** It shows that a smaller number can have bits that `L` does not have.

### Brute force

Try all sets of herbs. That is fine for 12 herbs and impossible for 40000.

### Optimal

Think of the final code. Either it has only bits of `L`, or it is smaller than `L` in another way: at the highest bit where the two differ, `L` has 1 and the code has 0. Above that bit the code stays inside `L`, and below it anything is fine. So every allowed code fits inside one of at most 31 masks. A mask is itself allowed, so for each mask add up all herbs that fit and keep the best.

## Writing The Solution

Read the input, call `bestStrength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tonic-code-under-doctor-limit-run]]

The time complexity is O(30 · n) and the extra space is O(1).

Common mistake: checking `code[i] <= L` herb by herb. Codes 4 and 2 are both at most 5, but together they make 6.

**A limit on a number becomes a few masks: pick the first bit where you go below.**
