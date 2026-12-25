## Problem

**How do you turn a word into a mark when the word may not be a number at all?**

```text
Input   Output
4       mark 45
45      skip AB
AB      mark 7
007     mark -5
-5      total 47
```

`45`, `007` and `-5` can be read as `int` values, giving 45, 7 and -5. `AB` cannot, so it is skipped and adds nothing to the total of 47.

## Understand The Problem

- Valid means a whole number that also fits in an `int`.
- A skipped word is printed exactly as it was typed.
- A valid mark is printed as a number, so leading zeros and a `+` disappear.

> **Note:** an entry that fails must not stop the other entries from being read.

## Coming Up With The Solution

### Example 1: a slip of the finger

Take the entries `18`, `1B` and `20`. For `18`, `Integer.parseInt` returns 18 and the method returns `mark 18`. For `1B` it throws `NumberFormatException`, control jumps to the `catch` block, and the method returns `skip 1B`. For `20` it returns `mark 20` again. The total is 38.

**Why this example?** the middle entry fails, and the program still reads the entry after it.

### Brute force

Check the sign and every character yourself, then compare the digits with the limits of `int`. It works, but it is long, and the range check is easy to get wrong.

### Optimal

`Integer.parseInt` already knows every rule: the sign, the digits and the limits of `int`. When a rule breaks, it throws `NumberFormatException`. Put the call in a `try` block and return the `mark` line from it. In the `catch` block for that exception return the `skip` line. Each entry gets its own call, so one bad entry affects only itself.

## Writing The Solution

Read the input, call `readMark`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: checking only that all characters are digits. `2147483648` passes that check and then crashes the program when it is parsed. Reading with `Long.parseLong` accepts it silently, which is also wrong.

**When a call can fail, try it and catch the exception it names.**
