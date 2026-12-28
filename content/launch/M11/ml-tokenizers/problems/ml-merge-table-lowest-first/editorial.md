## Problem

**Cut every word with the table of joins, always using the highest row that fits the word as it is now.**

```text
Input           Output
1               10 256
3 3             400 20
20 30 900       30 40
10 20 400
900 40 256
4 10 20 30 40
3 10 20 20
2 30 40
```

`10 20 30 40` lets row 0 join 20 and 30 before row 1 can take the 20, and row 2 then finishes `10 256`.

## Understand The Problem

- The rank is the row's place, never the size of `made`.
- One join replaces all places of its pair.
- A token in the answer may be a plain symbol that nothing joined.

> **Note:** Real tables come from training, so a row's parts are always made above it. Yours must also work when that is not so.

## Coming Up With The Solution

### Example 1: a top row that has to wait

Table: row 0 is `500 3 600`, row 1 is `1 2 500`. The word is `1 2 3`. Row 0 does not fit yet. Row 1 gives `500 3`. Now row 0 fits and gives `600`. One walk from top to bottom would have stopped at `500 3`.

**Why this example?** It shows why the whole table must be asked again after every join.

### Brute force

Read the table from the top for every step of every word. With 3,000 rows and 3,000 words that is millions of row checks, each over a whole word.

### Optimal

A dictionary turns the question around: ask for each pair of the word whether it has a rank. The smallest rank is the next join. A word of length L needs at most L − 1 joins, so at most about L² looks, and words are short. Equal words are cut once and remembered, which saves most of the work in real text.

## Writing The Solution

Read the input, call `encode_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + D·L^2), D the number of different words and the extra space is O(m + S).

Common mistake: Going from left to right and joining whatever fits first. The order belongs to the table, not to the word.

**The table decides who goes first, and every join makes you ask it again.**
