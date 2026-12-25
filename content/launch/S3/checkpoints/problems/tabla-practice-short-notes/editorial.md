## Problem

**Rewrite the string, replacing each block of 3 or more equal letters by the letter and its length.**

```text
Input        Output
dddhttttaa   d3ht4aa
```

The blocks of `dddhttttaa` are ddd, h, tttt and aa. They are written as d3, h, t4 and aa, which gives d3ht4aa.

## Understand The Problem

- A block is made of neighbouring equal letters only.
- The number is the length of the block, and it can have several digits.
- Blocks of 1 or 2 letters stay as they are.

> **Note:** The same letter may appear again later. That is a new block with its own count.

## Coming Up With The Solution

### Example 1: a long block next to a pair

Take `kkkkkrr`. The first block starts at 0 and ends before 5, so it has 5 letters and is written k5. The second block is rr, with 2 letters, so it stays rr. The result is k5rr.

**Why this example?** It shows both sides of the rule in seven letters.

### Brute force

A pattern search can find each stretch of three or more equal letters and replace it. It is short, but you should be able to do the walk yourself.

### Optimal

Keep `i` at the start of a block. Move `j` forward while `s[j]` equals `s[i]`. Now the length is `j - i`. Add the written form to a list or a string builder, and set `i = j`. Although there are two loops, `j` only moves forward, so the total work is O(n). Collect the pieces and join them at the end; adding to a string again and again can cost O(n^2) in some languages.

## Writing The Solution

Read the input, call `writeShort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tabla-practice-short-notes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing a block only when the letter changes, and so losing the last block.

**Two pointers that only move forward visit each letter once.**
