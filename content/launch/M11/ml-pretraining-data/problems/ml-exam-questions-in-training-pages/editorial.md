## Problem

**For each test item find the share of its m-gram positions seen in the training pages, flag the high ones, and report accuracy on all items and on the clean ones.**

```text
Input              Output
1                  2 0.750000000 0.500000000
2 4 2 50           0.666666667 0.500000000 0.000000000 0.000000000
5 10 11 12 13 14
3 20 21 22
1 4 10 11 12 99
1 3 21 22 30
0 3 5 6 7
1 2 7 8
```

Item 1 has pairs (10, 11), (11, 12), (12, 99); the first two are in page 1, so 2/3 and it is flagged. Item 2 hits 1 of 2, exactly on the mark of 50. The two clean items have 1 right of 2.

## Understand The Problem

- Overlap counts positions, so a repeated m-gram counts every time.
- Training m-grams never cross from one page into the next.
- With no clean item, the clean accuracy is -1.

> **Note:** Reports of large models check their test sets this way: if the clean score is much lower than the full score, the model was partly remembering, not reading.

## Coming Up With The Solution

### Example 1: a quiz built from the sports page

m = 2, pages (1 2 3) and (4 5). Item 4 5 6 3 has pairs (4 5) seen, (5 6) not, (6 3) not: 1/3. Item 3 4 5 has (3 4), which crosses the page end, not seen, and (4 5) seen: 1/2.

**Why this example?** It shows the page boundary rule.

### Brute force

A set of tuples for the pages and a walk over item positions: about 300,000 tuple builds, which plain Python does in a second or so.

### Optimal

Concatenate the pages, build codes c = c · 1000 + next token m times over shifted slices, and keep a window only when its first and last token have the same owner. Sort and deduplicate the page codes. Build item codes the same way, mark hits with one membership test, and sum hits per item with bincount by owner.

## Writing The Solution

Read the input, call `contamination`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N log N) for N tokens in all and the extra space is O(N).

Common mistake: Gluing pages into one stream and keeping every window: the end of one story and the start of the next then look like text the model has read.

**One integer per window, one sorted array, one lookup for everything.**
