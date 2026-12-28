## Problem

**Read pages in order and mark each as an exact copy, a near copy, or kept, comparing only with kept pages.**

```text
Input                                   Output
1                                       keep
4 2 50                                  exact 1
Rain floods the old bazaar road         near 1
RAIN floods the old bazaar road         keep
Rain floods the old bazaar road again
Mill strike ends after ten days
```

Page 2 equals page 1 after lowercasing. Page 3 shares all 5 word pairs of page 1 and adds one, so J = 5/6, above one half. Page 4 shares no pair.

## Understand The Problem

- Exact copies are found on the normalised word lists, before any shingle.
- The shingles form a set: repeated runs count once.
- On equal similarity the earlier kept page wins.

> **Note:** Duplicate text makes a model memorise and wastes compute. Exact copies are cheap to catch with a hash; near copies need a similarity, and Jaccard of word shingles is the usual one.

## Coming Up With The Solution

### Example 1: three short notices

k = 1, p = 50. Page 1 "a b c", kept. Page 2 "a b d": shares a, b out of 4, J = 0.5, near 1. Page 3 "b d e": compared only with page 1, shares b out of 5 words, J = 0.2, kept, though it looks more like page 2.

**Why this example?** It shows why dropped pages are not references.

### Brute force

Compare shingle lists pair by pair for every kept page. With 400 pages of 60 words that is about 80,000 page pairs times 3,600 shingle pairs, far too slow.

### Optimal

Normalise with one regular expression, keep a dictionary from word tuple to kept page for exact copies, and store each kept page's shingle set. For a new page, the set intersection gives the shared count, the union follows from the sizes, and all comparisons are in whole numbers.

## Writing The Solution

Read the input, call `dedup_pages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · s) and the extra space is O(n · s).

Common mistake: Adding dropped pages to the list of references; a chain of small edits then never meets its true first copy.

**Normalise, check exact, then compare sets with the kept pages only.**
