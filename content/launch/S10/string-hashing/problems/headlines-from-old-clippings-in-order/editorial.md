## Problem

**Sort headlines, each given as clippings of one page, in dictionary order.**

```text
Input         Output
11 3          2 3 1
sunrainnews
1 1 3
2 4 5 6 7
2 4 7 11 11
```

Sample 1 gives `sun`, `rain` and `rains`. `rain` ends while still matching `rains`, so it is earlier.

## Understand The Problem

- A headline can be far longer than the page, because clippings repeat.
- Cuts may fall at different places in two headlines.
- Equal texts are ordered by number.

> **Note:** The sum of all clippings is small. That, and not the length of the text, is what the work should depend on.

## Coming Up With The Solution

### Example 1: equal text with different cuts

Let the page be `newsnow`. One headline takes `(1, 3)` and then `(5, 7)`, another takes `(1, 2)` and `(3, 3)`. Step by step the pieces are `ne`, `w`, then only the first headline has `now` left. So the second headline is the start of the first and comes before it.

**Why this example?** The pieces to compare are cut by whichever clipping ends first.

### Brute force

Build all texts and sort them. One headline may have 5 · 10^4 clippings of 10^5 letters, about 5 billion letters.

### Optimal

Keep a pointer into each clipping list. The next piece has the length of the shorter rest. Hashes say in one step whether the two pieces are equal. If they are, move on. If not, binary search the common start inside this piece and compare the letter after it. A comparison costs at most the number of clippings of the shorter list plus one logarithm, and merge sort uses `O(h log h)` comparisons.

## Writing The Solution

Read the input, call `sortHeadlines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:headlines-from-old-clippings-i-run]]

The time complexity is O(n + (C + h) · log h + h · log h · log n), C is the number of clippings and the extra space is O(n + C).

Common mistake: treating a headline that runs out as equal to the other one. The shorter headline comes first.

**A long string made of pieces can be compared without ever being built.**
