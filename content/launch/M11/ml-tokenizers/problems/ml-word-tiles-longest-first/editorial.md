## Problem

**Cut every word from left to right into the longest stamps that fit, or give the whole word one unknown id.**

```text
Input                            Output
1                                2 3 4
6 4 10                           1 0
dak ##ghar ##gh dakgh ##ar ##i   1 6
dakghar dak ghar dakiar          3 0 5 4
```

`dakgh` is longer than `dak`, so it is used first and `##ar` finishes the word. `ghar` has no start stamp, so it is unknown.

## Understand The Problem

- The first stamp has no mark; every later one has `##`.
- A stuck word loses all its stamps, not only the last part.
- A word of exactly `limit` letters is still tried.

> **Note:** This is the WordPiece rule that BERT uses. It is fast and simple, but one strange letter hides the whole word from the model, which byte ids avoid.

## Coming Up With The Solution

### Example 1: a door plate

Take the stamps `ga`, `gali`, `##li`, `##n`, `##1` and the word `galin1`. At place 0 the cuts shrink until `gali` fits. At place 4 `##n1` is not in the box but `##n` is. At place 5 `##1` fits. The ids are 1, 3, 4.

**Why this example?** It uses a start stamp, two inside stamps and a cut that must shrink once.

### Brute force

At each place compare all `v` stamps with the next letters. With 5000 stamps and 100,000 letters that is 500 million comparisons.

### Optimal

Keep the stamps in a dictionary. A cut is a string, so one look tells whether it is a stamp. Start with the longest stamp size in the box, not with the rest of the word: in a word of 5000 letters that saves almost all looks. The first cut found is the longest one, so take it and move on.

## Writing The Solution

Read the input, call `stamp_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(letters · 20) and the extra space is O(v + ids).

Common mistake: Adding the unknown id after the stamps already used. The model would then read half a word that the rule has given up.

**Longest first, never back, and all or nothing for the word.**
