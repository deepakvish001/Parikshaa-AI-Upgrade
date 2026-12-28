## Problem

**Drop copies of common words by their draws, then list each word with its close neighbours in what is left.**

```text
Input                                Output
1                                    6 7:2 2:7 2:7 7:2 7:5 5:7
1 0.15 1
5 7 2 7 5 7
0.2000 0.5000 0.1000 0.7000 0.9000
```

Only the last 7 is dropped, and the four words left have three neighbour links, each written from both sides: 6 pairs.

## Understand The Problem

- The share is counted over all sentences of the case, before anything is dropped.
- Two copies of one word have the same chance but different draws, so one can stay and the other go.
- A pair and its mirror are both listed, because each word is the centre once.

> **Note:** A rare word has a share under `a`, so its chance is 1 and it always stays.

## Coming Up With The Solution

### Example 1: a line with one doubled word

Words 5 5 8 6, a = 0.32, window 1. Word 5 has share 0.5 and chance 0.8. The others have share 0.25, so their chance is 1. The draws are 0.9, 0.4, 0.99, 0.5. The first 5 goes, and 5 8 6 is left. The pairs are 5:8, 8:5, 8:6, 6:8.

**Why this example?** The word 8 has a very high draw and still stays, because its chance is capped at 1.

### Brute force

Count a word again for every place, and compare every two places of a sentence. With 8000 words in one sentence that is 64 million comparisons.

### Optimal

Count all words in one walk and divide by the total. For each sentence keep the words whose draw is below the chance. Only then slide the window over the short list. The left end is cut at the start and the right end at the last word. Each centre does at most 10 steps.

## Writing The Solution

Read the input, call `training_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n w) and the extra space is O(n w).

Common mistake: Sliding the window over the old sentence and skipping dropped words. Then a dropped word still takes a place, and pairs are lost.

**Thin first, close up, and only then look at neighbours.**
