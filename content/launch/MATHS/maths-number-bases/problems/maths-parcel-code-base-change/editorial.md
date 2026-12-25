## Problem

**Write a number given in base `a` again in base `b`.**

```text
Input     Output
1         101111
16 2 2F
```

The code `2F` in base 16 means `2 × 16 + 15 = 47`. Dividing 47 by 2 again and again gives remainders 1, 1, 1, 1, 0, 1. Read them from the last one to the first: `101111`.

## Understand The Problem

- `a` is the base the code is written in, and `b` is the base you must write.
- A letter is a digit: `A` is worth 10 and `Z` is worth 35.
- The number itself does not change. Only the way it is written changes.

> **Note:** The value can be as large as 10^15, so it needs a 64-bit type in C, C++ and Java.

## Coming Up With The Solution

### Example 1: from base 5 to base 8

Take the code `342` from base 5 to base 8. Read it: 3, then `3 × 5 + 4 = 19`, then `19 × 5 + 2 = 97`. Now divide by 8: 97 leaves 1 and gives 12, 12 leaves 4 and gives 1, 1 leaves 1. From last to first the answer is `141`.

**Why this example?** Neither base is ten, so you see that the value in the middle is all that connects the two ways of writing.

### Brute force

Find the value, list the powers of the new base, and take away each power as many times as it fits. It is correct, but you have to keep the list and count by repeated subtraction.

### Optimal

Reading left to right, one more digit on the right means the old value moves one place up, so `value = value * a + digit`. For writing, note that `value = b * (value // b) + value % b`. The first part ends in zero in base `b`, so `value % b` must be the last digit. Divide by `b` and repeat for the next digit. At most 50 digits come in or go out, so every parcel is fast.

## Writing The Solution

Read the input, call `changeBase`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-parcel-code-base-change-run]]

The time complexity is O(L) per parcel, L is at most 50 and the extra space is O(L).

Common mistake: forgetting that zero has one digit. A loop that runs while the value is positive prints nothing for it.

**Digits in, value in the middle, remainders out.**
