## Problem

**Score pairs of texts by how close their word vectors are, with more weight for rare words, and compare the scores with human marks.**

```text
Input   Output
1       0.746667 0.496887 0.000000 0.998967
4 2 3
2 0
0 1
3 4
0 0
2 0 1
1 2
1 0
2 1 2
2 1 2
0
9 6 1
```

The first two pairs score 0.746667 and 0.496887, the empty one 0. People gave 9, 6 and 1, the same order, so the correlation is near 1.

## Understand The Problem

- Recall asks whether each original word has a partner; precision asks the same for each new word.
- One word may be the partner of many.
- The weights come from the originals only, and each original counts a word once.

> **Note:** Vectors with opposite meanings often point in similar directions, because `early` and `late` stand in the same places. So a high score is a hint, not a proof, and the check with people is needed.

## Coming Up With The Solution

### Example 1: a boat at the pier

One side has two words with weights 2 and 1. Their best cosines are 0.9 and 0.3. The weighted mean is (1.8 + 0.3) / 3 = 0.7. If the other side gives 0.5, then F = 0.7 / 1.2 = 0.583333.

**Why this example?** The rare word is matched well, so the result is above the plain mean 0.6.

### Brute force

Work out a cosine for every word of one text with every word of the other. Two texts of 2000 words and 64 numbers need 256 million products, again for each pair.

### Optimal

There are only V words, so one product of the vectors at length 1 with their transpose holds every cosine. A pair is a block of this table. Its row maxima give recall and its column maxima precision. Weights taken by word number count copies correctly.

## Writing The Solution

Read the input, call `meaning_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(V^2 · d + sum of |x| · |y|) and the extra space is O(V^2).

Common mistake: Taking both maxima along the same axis. With texts of equal length the shapes fit and nothing warns you.

**One table of cosines, two directions of best partners, and people as the last judge.**
