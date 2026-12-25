## Problem

**How do you turn text into an `int` and survive text that is not one?**

```text
Input   Output
4       16 2
10
4x
6
two
```

In sample 1 the entries `10` and `6` are read as numbers and add up to 16. The entries `4x` and `two` cannot be read, so the junk count is 2.

## Understand The Problem

- Each entry is one word of text.
- The total counts only good entries.
- Too big and too small numbers are junk.

> **Note:** you do not need to check the characters yourself.

## Coming Up With The Solution

### Example 1: a mixed sheet

Take `12`, `abc` and `-2`. `readRuns("12", 0)` gives 12. `readRuns("abc", 0)` makes parseInt throw, the catch gives 0, and with fallback -1 it gives -1. The two answers differ, so the program knows it is junk. `-2` gives -2 both times. The total is 10 and the junk count is 1.

**Why this example?** it has a good number, junk and a negative number.

### Brute force

You could test each character, allow one sign in front, and then compare the digits with the largest `int`. It is long and easy to get wrong.

### Optimal

`Integer.parseInt` already knows every rule. Call it inside `try`. When the text is not a valid `int`, it throws `NumberFormatException`; catch exactly that and return the fallback.

## Writing The Solution

Read the input, call `readRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: checking only that all characters are digits. Then `-5` is rejected, and `2147483648` still throws.

**Let parseInt decide, and catch its exception.**
