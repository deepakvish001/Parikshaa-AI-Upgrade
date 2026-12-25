## Problem

**Print the words of a line in reverse order with single spaces.**

```text
Input               Output
meet   at gate  5   5 gate at meet
```

The words are `meet`, `at`, `gate`, `5`. Reversed, they are `5 gate at meet`. The extra spaces vanish.

## Understand The Problem

- A word is a run of characters that are not spaces, digits included.
- Spaces may be anywhere and in any number.
- The letters inside a word are not reversed.

> **Note:** The hard part is the spaces, not the reversal.

## Coming Up With The Solution

### Example 1: a line with spaces at both ends

Take `  red  fox ` . From the right skip one space, take `fox`, skip two spaces, take `red`, skip the two spaces at the start. The answer is `fox red`.

**Why this example?** It has spaces at both ends and two together, so each skip matters.

### Brute force

Put every finished word in front of the answer. Each step copies the whole answer, which is O(n^2) for many short words.

### Optimal

Keep an index at the end of the line. Skip spaces to the left, then move to the start of the word, and append that word to the answer. Stop when the index reaches 0. Each character is visited once.

## Writing The Solution

Read the input, call `reverseWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-reverse-words-of-teleg-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: splitting on every single space and keeping the empty pieces, or forgetting the word that begins at position 0.

**Skip the spaces, take a word, repeat.**
