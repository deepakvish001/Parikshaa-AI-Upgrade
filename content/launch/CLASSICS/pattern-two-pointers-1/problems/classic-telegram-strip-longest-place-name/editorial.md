## Problem

**Find the longest name in the list that can be made by erasing letters of the strip.**

```text
Input      Output
sitapura   sitar
4
puri
sitar
tapur
pura
```

In sitapura, the letters s, i, t, a and r appear in that order, and so do t, a, p, u and r. Both names have 5 letters. sitar is earlier in the alphabet, so it wins over tapur.

## Understand The Problem

- Erasing keeps the order of the letters that stay.
- The letters of a name need not be next to each other in the strip.
- Length comes first, the alphabet only breaks ties, and `-` means nothing fits.

> **Note:** Every name is checked against the full strip. Using a letter for one name does not use it up for another.

## Coming Up With The Solution

### Example 1: one strip and three short names

Take the strip `mela` and the names `ml`, `lm` and `ea`. For `ml`, find m, then l after it: it fits. For `lm`, find l, then look for m after it: there is none. For `ea`, e and then a fit. `ea` and `ml` both have 2 letters, so the answer is `ea`.

**Why this example?** It shows that order matters and that a tie goes to the alphabet, not to the list order.

### Brute force

A table of the longest common subsequence between the strip and each name is correct, but it costs strip length times name length. Over 1000 names that is about 500 million cells.

### Optimal

Keep a pointer `j` on the name. Walk along the strip, and each time the strip letter equals `name[j]`, move `j` ahead. The name fits if `j` reaches its end. Taking the first matching letter is safe, because it leaves the longest rest of the strip for the other letters. Then compare the name with the best so far.

## Writing The Solution

Read the input, call `longestName`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-telegram-strip-longest-run]]

The time complexity is O(k · |s|) and the extra space is O(total length of the names).

Common mistake: keeping the first name of the longest length. The list is not sorted, so compare the two names as words.

**Checking a subsequence needs two pointers and one pass, not a table.**
