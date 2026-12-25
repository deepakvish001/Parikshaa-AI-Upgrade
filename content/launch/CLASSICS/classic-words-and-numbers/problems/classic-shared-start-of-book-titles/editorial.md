## Problem

**Find the longest beginning that every word shares.**

```text
Input     Output
3         man
mango
manna
manuals
```

`mango`, `manna` and `manuals` agree on `m`, `a`, `n`. At the fourth letter they differ, so the answer is `man`.

## Understand The Problem

- Each word is made of lowercase letters.
- The beginning must be shared by every word, not only by most of them.
- If even the first letter differs, print `NONE`.

> **Note:** The answer is always a prefix of the first word, so you only need to know its length.

## Coming Up With The Solution

### Example 1: the words `star`, `stop` and `sting`

Start with k = 4 from `star`. `stop` matches `s`, `t` and then fails, so k = 2. `sting` matches `s`, `t` and fails, so k stays 2. The answer is `st`.

**Why this example?** It shows that k only goes down, and that a later word can not make it grow again.

### Brute force

Take each length of the first word, longest first, and test all words. With a first word of thousands of letters this repeats the same comparisons many times.

### Optimal

Keep the shared length k. For each word, walk from position 0 while the letters match and you are inside both k and the word. The new k is that count. Every letter is looked at once, so the time is linear in the total length.

## Writing The Solution

Read the input, call `commonStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shared-start-of-book-t-run]]

The time complexity is O(S), S is the total length of the words and the extra space is O(1) extra.

Common mistake: comparing only neighbouring words, or only the first two, or going past the end of a short word.

**The common prefix can only shrink, so shrink one number.**
