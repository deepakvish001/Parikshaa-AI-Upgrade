## Problem

**Count the numbers from 1 to N that leave the screen empty.**

```text
Input   Output
57      5
```

In the first sample only two-digit codes with equal digits empty the screen. Those up to 57 are five.

## Understand The Problem

- The screen works like a stack: an equal digit pops, any other digit is added.
- A blank code always has an even number of digits.
- Codes shorter than `N` must still start with 1 to 9.

> **Note:** The content of the screen does not change how many endings work, only its length does: exactly one digit erases, whatever it is.

## Coming Up With The Solution

### Example 1: two free digits on a screen with 0 digits

With an empty screen, the first digit can be any of 10 and then only the same digit erases it: 10 endings. With 2 digits on the screen, two free digits must erase both: 1 ending.

**Why this example?** These are the first values of the table the method builds.

### Brute force

Type every number up to N and check the screen. With thousands of digits in N this is impossible.

### Optimal

Let `f[r][h]` be the ways for `r` free digits to empty a screen of `h` digits. `f[r][0] = 10·f[r-1][1]`, else `f[r][h] = f[r-1][h-1] + 9·f[r-1][h+1]`. Keep the real screen of the prefix of `N`. At each position, each smaller digit either erases its last digit or adds. Add shorter codes with first digit 1 to 9, and `N` itself if it is blank.

## Writing The Solution

Read the input, call `blankCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keypad-codes-that-end-blank-run]]

The time complexity is O(D²), D is the number of digits and the extra space is O(D).

Common mistake: remembering the whole screen content, or letting a shorter code start with 0.

**When all letters behave alike, only the stack depth matters.**
