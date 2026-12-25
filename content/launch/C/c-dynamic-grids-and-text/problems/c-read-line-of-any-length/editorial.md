## Problem

**How do you read a whole line when nobody tells you how long it will be?**

```text
Input         Output
Race starts   11 R s new
Go Red        6 G d new
Go Red        6 G d same
              0 - - new
.             4
              Race starts
```

`Go Red` comes twice, so its second copy is `same`. The empty line has length 0 and two `-`. `Race starts` has 11 characters and is the longest.

## Understand The Problem

- The newline ends a line and is not part of it.
- An empty line is a real line; only the end of all input gives `NULL`.

> **Note:** each call must give a new block, because the program still holds the line before.

## Coming Up With The Solution

### Example 1: a block that grows twice

Say the block starts with 4 places and the line is `victory`. The letters `v`, `i`, `c` fill three places; one is kept for the zero. Before `t` the block doubles to 8. Now `t`, `o`, `r`, `y` fit, and the zero goes in the last place.

**Why this example?** it shows the room that the final zero needs.

### Brute force

Ask `realloc` for one more byte at every character. It is correct, but each call may copy the whole line, which can grow to about the square of the length.

### Optimal

Read the first character; if it is `EOF`, there is no line. Otherwise keep a length and a capacity. While the character is not a newline or `EOF`, make sure there is room for it and the zero, doubling if not, and store it. Close the string with `'\0'` and return it. Doubling copies each character only a few times in all.

## Writing The Solution

Read the input, call `read_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: a fixed array such as 1024 characters, which cuts or splits a longer line.

**When the size is unknown, grow the block as you go and keep one place for the zero.**
