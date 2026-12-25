## Problem

**Count the readings x in [L, R] whose digit sum changes by exactly T after adding D.**

```text
Input      Output
4          18
1 20 9 0   2
1 20 9 9   2
1 9 2 -7   0
1 20 9 1
```

With D = 9 there is one carry whenever x does not end in 0, and then the change is 9 - 9 = 0.

## Understand The Problem

- `x` is the meter reading at the start, and `x + D` is the reading at the end.
- Numbers go up to 10^18, so the answer needs 64 bits.
- A change that no `x` can give has count 0.

> **Note:** The change never depends on the digits themselves, only on how many columns carry.

## Coming Up With The Solution

### Example 1: adding 5

Take D = 5 and T = -4. The digit sum of D is 5, so 5 - 9k = -4 gives k = 1 carry. In 1 to 12 that means x whose last digit is 5 or more: 5, 6, 7, 8, 9.

**Why this example?** It turns a condition about two numbers into a count of carries.

### Brute force

Try every x, add D and compare the digit sums. The range can hold 10^18 numbers.

### Optimal

Let k be (digitsum(D) - T) / 9; if it is not a whole number from 0 to 19, the answer is 0. Count x ≤ N with exactly k carries, going from the lowest digit. The state is the carry, the carries so far, and whether the low digits of x are larger than the low digits of N. The answer is count(R) - count(L - 1).

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeep-meter-digit-sum-change-run]]

The time complexity is O(19 · 19 · 10) per case and the extra space is O(19).

Common mistake: Comparing with N from the low end as if it were the high end. A higher digit that differs overrides everything below it, and an equal digit keeps the old verdict.

**Carries, not digits, decide how a digit sum changes.**
