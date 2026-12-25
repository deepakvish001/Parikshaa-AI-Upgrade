## Problem

**List every way to write n as a product of two or more numbers, each at least 2.**

```text
Input   Output
12      3
        2 2 3
        2 6
        3 4
```

12 can start with 2 or with 3. Starting with 2, the 6 that is left can stay as it is or split into 2 and 3. Starting with 3, the 4 stays.

## Understand The Problem

- `2 6` and `6 2` are the same plan, so only `2 6` is printed.
- `n` alone is not a plan: a plan needs two numbers.
- A prime number prints `0`.

> **Note:** The limit on the number of plans keeps the output small even when n is near a billion.

## Coming Up With The Solution

### Example 1: a number with a repeated factor

Take 18. Choose 2, and 9 is left. From 2, only 3 divides 9 up to its square root, so we get 2 3 3, and then we close 2 9. Back at 18, choose 3 with 6 left: 3 6. The plans are 2 3 3, 2 9 and 3 6.

**Why this example?** It has two equal numbers in one plan, so both the reuse of a factor and the square case are seen.

### Brute force

Find every divisor first and try each as the next number until the product is n. It is correct, but finding divisors one by one up to a billion is too slow.

### Optimal

Keep the numbers in non-decreasing order, so each plan appears once. With `rest` left, the next number `f` needs a partner at least as big, so try `f` only while `f * f <= rest`. Go deeper with `rest / f` first and record `rest / f` afterwards. This order is already dictionary order.

## Writing The Solution

Read the input, call `factorWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-biscuit-packing-p-run]]

The time complexity is O(total trial divisions), about the number of partial plans times the square root of what is left and the extra space is O(log n) besides the answer.

Common mistake: writing `f * f < rest`, which loses plans such as `3 3`.

**A fixed order of choices removes duplicates without any set.**
