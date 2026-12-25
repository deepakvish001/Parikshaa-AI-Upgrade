## Problem

**Cut the code into blocks of one letter, ignoring case and at most 9 long, and write each block in its short form.**

```text
Input       Output
aaAbBcccc   3abb4c
```

aaA is one block of 3 because case does not matter. bB is a block of 2, written as its first character twice. The four c letters become 4c.

## Understand The Problem

- The block rule ignores case, the output does not.
- A run longer than 9 gives several blocks.
- Blocks of 1 and 2 are written without a digit.

> **Note:** Every count is one digit, so the short form is never longer than the code.

## Coming Up With The Solution

### Example 1: a long run with mixed case

Take ddDDdddddddE. There are eleven letters d, then E. The first block takes nine and is written 9d. The next block starts at a small d and has two letters, so it is dd. The last block is E. The answer is 9dddE.

**Why this example?** It passes the limit of 9 and shows that the next block picks its own first character.

### Brute force

Go letter by letter and grow the current block. Close it when the letter changes or it has 9 letters. This is already linear, and it is a good check for the faster writing.

### Optimal

Keep `i` at the start of a block and `j` just after it. Move `j` forward while `j` is inside the code, the block is shorter than 9 and the letters match in lower case. The length is `j - i`. Write it by the three rules and set `i = j`.

## Writing The Solution

Read the input, call `shortLabel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:short-labels-ignoring-letter-c-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing the letters with their case, or forgetting the limit and writing a count such as 12.

**Two indexes give one block at a time.**
