## Problem

**How many capitals, small letters, digits and other signs does each word hold?**

```text
Input            Output
1                2 9 1 2
Happy-Diwali2!
```

`Happy-Diwali2!` has 14 characters: 2 capitals, 9 small letters, 1 digit and 2 signs, which adds up to 14.

## Understand The Problem

- `scanf` with `%s` stops at a space or a new line, so one call reads one word and adds the `'\0'`.
- The function gives back four numbers, so it receives four pointers and writes through them.
- The four numbers of a word always add up to its length.

> **Note:** the variables are not fresh; the caller uses the same four for every word.

## Coming Up With The Solution

### Example 1: a second word with old counts

Suppose the counts still say 1, 3, 0, 0 from the word before. The function first writes 0 into all four. Then it reads `R`, a capital, so `*upper` is 1. It reads `7`, a digit, so `*digit` is 1. It reads `?`, which fails all three tests, so `*other` is 1. The line is `1 0 1 1`.

**Why this example?** without the first step the line would have been `2 3 1 1`.

### Brute force

Walk the word four times, once for each kind, and count the matching characters. It gives the right numbers but reads every character four times for no gain.

### Optimal

One walk is enough, because each character belongs to exactly one kind. Set the four values to 0. For every character up to `'\0'`, ask the tests in a chain of `if` and `else if`, and add one to the matching value with `(*name)++`. The brackets matter: `*name++` would move the pointer instead. Cast the character to `unsigned char` before a `ctype.h` call.

## Writing The Solution

Read the input, call `count_banner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: writing the ranges with `>` and `<` instead of the library tests, which leaves out `A`, `Z`, `0` and `9`.

**Reset the counters where the counting starts, not somewhere else.**
