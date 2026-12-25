## Problem

**Find the original number of the n-th token that survives all rounds.**

```text
Input     Output
4 4       13
2 3 4 5
```

With rounds 2, 3, 4, 5 the fourth survivor had place 4 before the last round, then 5, then 7, then 13.

## Understand The Problem

- Each round counts only the tokens that are still there.
- The answer can be far larger than any built-in integer of C, C++ or Java.
- Token 1 is never crossed out, since every step is at least 2.

> **Note:** The line is endless, so there is nothing to build. Only one token matters.

## Coming Up With The Solution

### Example 1: one round with step 4

With k = 4 the survivors are 1, 2, 3, 5, 6, 7, 9. The 7th is 9. The formula gives 7 + (7-1)//3 = 9.

**Why this example?** 6 is a multiple of 3, so this is where an off-by-one shows.

### Brute force

Cross out tokens one by one. With 10000 rounds of step 2 the answer has about 3000 digits, so this can never finish.

### Optimal

In a round with step k, every full group has k-1 survivors and then 1 crossed token. A survivor at new place x has (x-1)//(k-1) full groups before it, so its old place was x + (x-1)//(k-1). Undo the last round first. Store x in limbs of nine digits: copy it, subtract 1, divide by the small number k-1 and add.

## Writing The Solution

Read the input, call `originalToken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-number-after-crossing-ro-run]]

The time complexity is O(r · d), d is the number of limbs of the answer and the extra space is O(d).

Common mistake: using x instead of x - 1. A token that ends a group of survivors does not pass that group's crossed token.

**When a process only removes things, follow one survivor backwards.**
