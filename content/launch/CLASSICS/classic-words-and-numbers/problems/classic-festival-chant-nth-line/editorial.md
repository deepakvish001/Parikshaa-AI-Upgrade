## Problem

**Read the line out n - 1 times and print what you end with.**

```text
Input   Output
5       111221
1
```

From `1` we read "one 1", giving `11`. Then "two 1s" gives `21`, "one 2, one 1" gives `1211`, and reading that gives `111221`.

## Understand The Problem

- Only neighbouring equal digits form a block.
- The new line is made of pairs: a length, then a digit.
- A length of 10 or more takes two characters.

> **Note:** No formula jumps straight to line n, so every line before it has to be made.

## Coming Up With The Solution

### Example 1: a first line with a long block

Start with `777777777777`, twelve 7s. Line 2 is `127`: the length 12, then the digit 7. Line 3 reads three blocks of size one and gives `111217`.

**Why this example?** The length 12 takes two characters, and the next reading treats them as ordinary digits.

### Brute force

Make the lines one after another, cutting each into blocks. This is already the natural way; what goes wrong is making the previous line again and again by recursive calls.

### Optimal

Keep only the current line. Put `i` at the start of a block and move `j` while the digit is the same. Append `j - i` and the digit, then jump `i` to `j`. Repeat for `n - 1` lines. A line grows by about 30 percent each time, so the total work is a few times the length of the last line.

## Writing The Solution

Read the input, call `lineAt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-festival-chant-nth-lin-run]]

The time complexity is O(total length of all lines) and the extra space is O(length of line n).

Common mistake: writing the length as one character, which fails for a block of 10 or more.

**When each term is defined by the one before, keep that one and build the next.**
