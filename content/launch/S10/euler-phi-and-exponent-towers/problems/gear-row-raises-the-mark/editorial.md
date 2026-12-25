## Problem

**For every job of type 2, find the mark after the hand passes through gears l to r.**

```text
Input     Output
100 4 4   29
3 2 5 7   64
2 1 2 3   43
2 1 2 2
1 2 9
2 1 4 3
```

The first two gears, with numbers 3 and 2, together raise to the power 6, so 3 goes to 29 and 2 goes to 64. After the change the four gears give the power 945.

## Understand The Problem

- Each gear raises the current mark to its number, modulo `m`.
- Jobs of type 1 change one gear for all later jobs.
- A gear with number 0 turns every mark into 1 (modulo `m`).

> **Note:** The order of the gears does not change the result, but one by one is too slow for 25000 jobs.

## Coming Up With The Solution

### Example 1: a dial of 10 marks

Take two gears with numbers 2 and 3, and start on mark 2. The first gives 4, and the second gives 4^3 = 64, which is mark 4. In one step it is 2^6 = 64, also mark 4.

**Why this example?** It shows that a row of gears is one power, the product of their numbers.

### Brute force

Walk through the range and take one power per gear. In the worst case this is 25000 gears times 25000 jobs.

### Optimal

The end mark is `x^P mod m`, where `P` is the product of the gear numbers from `l` to `r`. `P` can have thousands of digits. But `x^P ≡ x^(P mod phi(m) + phi(m))` when `P ≥ phi(m)`. So store any product as itself if below `phi(m)`, else as remainder plus `phi(m)`. Multiplying two stored values and cutting again gives the stored value of the true product, also with zeros. So a segment tree with point updates works. Then one fast power answers the job.

## Writing The Solution

Read the input, call `runGears`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gear-row-raises-the-mark-run]]

The time complexity is O(√m + n + q (log n + log m)) and the extra space is O(n).

Common mistake: reducing modulo `phi(m)` alone. That is Euler's theorem, and it needs `x` and `m` coprime.

**A huge product used only as an exponent can be kept in a small form that still multiplies.**
