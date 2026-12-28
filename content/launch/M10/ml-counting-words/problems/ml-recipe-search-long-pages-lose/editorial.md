## Problem

**For each query list at most `top` pages with the best score, where rare words count more and long pages are held back.**

```text
Input           Output
1               2 0 0.626672 1 0.537147
3 5 2 3 1 1     2 1 1.496951 2 0.470004
2 0 1
6 0 0 2 3 3 4
4 2 4 1 1
1 0
2 4 3
```

Page 1 has word 0 twice and still loses to page 0, because it holds 6 words where the mean is 4.

## Understand The Problem

- Length means all words on the page, repeats included.
- Empty pages count in `N` and in the mean.
- Because of the 1 inside the logarithm, a page with a query word always scores above 0.

> **Note:** With `k1` = 0 only presence counts, and the formula would divide 0 by 0 for a missing word.

## Coming Up With The Solution

### Example 1: one word, one average page

Take `k1` = 2 and a page of mean length, so the bracket is 1. With the word once the count part is 1 · 3 / 3 = 1. Twice gives 6 / 4 = 1.5, four times 12 / 6 = 2. It never reaches 3.

**Why this example?** It shows each extra copy helping less than the one before.

### Brute force

For every query word go through all pages and count again. With 50 queries of 8 words and 100,000 words that is 40 million comparisons, done twice.

### Optimal

A gain depends on the word and the page only. Count all pairs once into a table of pages by words, get rare from its columns and the length part from its rows, and fill the gains. A query then adds its columns, repeated ones too, and a stable sort gives the order with small page numbers first.

## Writing The Solution

Read the input, call `find_pages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N · V + q · N log N) and the extra space is O(N · V).

Common mistake: Making a set of the query. The word written twice must be added twice.

**Work out what the query cannot change once, and each search becomes a short sum.**
