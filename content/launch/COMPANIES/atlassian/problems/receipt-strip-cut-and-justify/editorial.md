## Problem

**Lay the words on lines of width `w`, cutting and padding them by the printer's rules.**

```text
Input                      Output
4 10                       milk.refr-
milk refrigerator is off   igerator..
                           is.off....
```

After `milk` five places are free, so `refr-` fills the line. Then `igerator` takes a line, and `is` and `off` share the last one.

## Understand The Problem

- Each output line has exactly `w` characters.
- A piece is a whole word, the rest of a cut word, or a cut part with its hyphen.
- The last line is never spread.

> **Note:** A cut always fills the line completely, and at least two letters remain.

## Coming Up With The Solution

### Example 1: a short note with one long word

With width 7 and words `go`, `market`, the first line has `go`, then 4 places are free, so `mar-` follows. The second line is `ket....`.

**Why this example?** It shows a word that would fit on a fresh line but is still cut.

### Brute force

Rebuild every line as a string and add the spare dots one at a time. It is correct, and only wasteful; rebuilding or shifting the whole remaining text would be far too slow.

### Optimal

Keep the open line as a list of pieces with its used width. For the current word keep a start position, so the rest is never copied again and again. Either it fits, or we cut `f - 1` letters when `f` is at least 3, or we close the line. When closing, divide the spare dots by the number of gaps; the first remainder gaps get one more.

## Writing The Solution

Read the input, call `printStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:receipt-strip-cut-and-justify-run]]

The time complexity is O(total letters + lines · w) and the extra space is O(total letters).

Common mistake: Cutting only words longer than the whole strip. The rule cuts whenever three places are free.

**Decide what goes on a line first, and format it only once it is closed.**
