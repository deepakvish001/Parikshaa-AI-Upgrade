## Problem

**How do you delete useless spaces inside the same array, quickly even for 200000 characters?**

```text
Input                  Output
2                      15 [SEND MONEY SOON]
  SEND   MONEY  SOON   13 [REACHED SAFE.]
REACHED SAFE .
```

In the first telegram the two leading spaces are never written, and each longer run turns into one space, giving `15` characters.

## Understand The Problem

- A space is kept only between two characters that stay.
- The space before `.`, `,` or `?` is never kept.
- The returned length is the index where `'\0'` goes.

> **Note:** a space is decided only when the next real character is known.

## Coming Up With The Solution

### Example 1: a space that must vanish

Take `HI  ,  OK `. `H` and `I` are written. Two spaces only set `gap`. The comma is punctuation, so the space is dropped and `,` is written. After the next spaces, `O` is not punctuation, so one space and `O` are written, then `K`. The last space only sets `gap` and is forgotten. The result is `HI, OK`.

**Why this example?** one string shows all three rules.

### Brute force

For each unwanted space, shift the whole tail left. With 100000 such spaces and a tail of 100000 characters that is about ten thousand million moves.

### Optimal

Keep a read index `r`, a write index `w` and a flag `gap`. A space only sets the flag. For any other character, first write one space if the flag is set, `w > 0` and the character is not one of the three marks. Then write the character. Since `w` never passes `r`, nothing unread is overwritten. Finally put `s[w] = '\0'`.

## Writing The Solution

Read the input, call `squeeze`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the final `'\0'`, so the old tail still shows.

**To delete many characters, copy the survivors forward once.**
