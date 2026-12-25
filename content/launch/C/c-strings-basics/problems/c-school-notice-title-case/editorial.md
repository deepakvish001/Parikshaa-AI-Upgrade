## Problem

**How do you capitalise every word of a line and count the words in one pass?**

```text
Input                      Output
2                          3 [Annual Sports Day]
annual sports day          4 [Library Closed On Monday]
library closed on monday
```

`annual sports day` has words starting at `a`, `s` and `d`, so those three become capital and the count is `3`.

## Understand The Problem

- The line is changed in place; its length and spaces never change.
- Spaces at the ends and in a row make no extra words.

> **Note:** the first character of a word may be a digit or a bracket, and then nothing in that word becomes capital.

## Coming Up With The Solution

### Example 1: two spaces in a row

Take `go  NOW`. The flag says a word may start. `g` starts word one and becomes `G`; `o` stays small. Two spaces set the flag twice, which counts nothing. `N` starts word two and stays capital, `O` and `W` become small. The answer is `2 [Go  Now]`.

**Why this example?** counting spaces would have said three.

### Brute force

Cut out each word, fix it in another array and copy it back with its spaces. It works but it is much more code.

### Optimal

Keep one flag, `atStart`, true at the beginning and after every space. At a non-space character, if the flag is true, apply `toupper`, count a word and clear the flag; if not, apply `tolower`. Pass each `char` to these functions as `unsigned char`.

## Writing The Solution

Read the input, call `titleCase`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: changing only the first letter and leaving the other capitals as typed.

**Count word starts, never spaces.**
