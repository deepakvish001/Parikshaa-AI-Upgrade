## Problem

**Change each token between a locker number and its letters.**

```text
Input   Output
2       AZ
52      55
BC
```

52 gives `AZ` and `BC` gives 2 * 26 + 3 = 55.

## Understand The Problem

- `A` is 1 and `Z` is 26, so there is no zero.
- A token that starts with a digit is a number.
- Numbers reach 10^12, so 32 bits are not enough.

> **Note:** The only trap is the missing zero: a multiple of 26 ends in `Z`.

## Coming Up With The Solution

### Example 1: the number 702

Take 702. Subtract 1: 701 % 26 = 25, which is `Z`, and 701 / 26 = 26. Subtract 1: 25 % 26 = 25, `Z`, and nothing is left. The name is `ZZ`.

**Why this example?** 702 is the last two-letter name, so both steps hit the multiple-of-26 case.

### Brute force

Skip all shorter names first, then write the rest as an ordinary number with a fixed number of letters. It works but has two loops to get right.

### Optimal

Each step, lower the number by 1, take the remainder by 26 as the last letter, and divide by 26. Reading is the reverse: multiply by 26 and add the letter value from 1 to 26.

## Writing The Solution

Read the input, call `convert`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-locker-column-l-run]]

The time complexity is O(length) per token and the extra space is O(length).

Common mistake: taking the remainder without subtracting 1 first, or keeping the value in a 32-bit integer.

**When digits start at 1, subtract 1 before every remainder.**
