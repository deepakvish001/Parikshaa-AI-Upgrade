## Problem

**Report every pair of reviews whose signatures agree in at least `need` entries, with the estimate and the true likeness.**

```text
Input                Output
1                    1
3 3 4 2147483647 2   0 1 1.000000 0.666667
7 90 411 1100
5 1000 20 3
good chai
good chaat
cold lassi
```

"good chai" and "good chaat" share 6 of 9 pieces, so the true likeness is 0.666667, and their signatures agree often enough to be reported.

## Understand The Problem

- Spaces are characters and belong to pieces.
- Repeated pieces count once, so "aaaa" with `k` = 2 has one piece.
- The pair is chosen by the signature; `J` is only printed beside it.

> **Note:** The estimate may be off by a lot when `m` is small. More entries bring it closer to the truth.

## Coming Up With The Solution

### Example 1: two very short reviews

With `k` = 2, "mast" gives ma, as, st and "masta" gives ma, as, st, ta. Three pieces are shared out of four, so `J` = 0.75. Signatures of 8 entries would agree in about 6 of them.

**Why this example?** One extra letter adds one piece only, so small edits keep the likeness high.

### Brute force

Hash every piece with plain loops. With 400,000 pieces and 128 rules that is about 51 million slow steps, and the pairs come on top.

### Optimal

A set gives the pieces. Put their numbers in a column, multiply by the row `a`, add `b` and take the remainder: a table of pieces by rules. Its column minima are the signature. Comparing the signature table with itself counts equal entries for all pairs, and only the reported pairs need a set intersection.

## Writing The Solution

Read the input, call `copied_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L · m + n^2 · m) and the extra space is O(L + n^2 · m).

Common mistake: Taking the remainder after the smallest value. The remainder is what mixes the order, so without it every rule would favour the same piece.

**A few smallest numbers can stand for a whole text when you only ask how alike two texts are.**
