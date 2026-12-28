## Problem

**Rescore a short list of pieces, pack what fits, and place the best at both ends of the prompt.**

```text
Input             Output
1                 5 1 2
4 2 2 2 3 8 1 1
1 0 0 1
9 1 2 3 0 0 2
7 1 1 4 3 9 9
5 2 2 1 1 2 -1
2 3 1 9 9 0 0
```

Piece 1 has only one real word, `4 3`, so its score is 4 + 3 = 7 and it goes first. Piece 0 shares its book, so piece 2 follows.

## Understand The Problem

- Only pieces of the short list get a second look.
- Only the first `count[i]` rows of a piece are words; each also counts as one token.
- A piece that does not fit is passed over, and the walk goes on.

> **Note:** The quick score is used only for the short list and for ties.

## Coming Up With The Solution

### Example 1: one word against two pieces

The question has the single word 2. Piece A has the real words −3 and −1 and a leftover 0. Its dot products are −6, −2 and 0, but only the first two count: score −2. Piece B has the word −0.5, score −1. So B is ahead of A.

**Why this example?** If the leftover counted, A would get 0 and win wrongly.

### Brute force

Four nested loops do 500 · 40 · 12 · 8, about 2 million multiplications, in plain Python for every case.

### Optimal

One matrix product gives an array of shape (pieces, rows, question words). Put the lowest whole number where a row is not real, take the maximum over the rows and the sum over the question's words. Sort once with a stable sort, so ties keep the short list order. Then walk down with the used tokens and a count for each book.

## Writing The Solution

Read the input, call `pack_bag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · L · a · d + n log n) and the extra space is O(m · L · a).

Common mistake: Writing 0 over the leftover rows. Zero is not neutral for a maximum: it beats every negative score.

**For a maximum, the neutral value is the one that always loses.**
