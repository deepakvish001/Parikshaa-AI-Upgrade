## Problem

**For every cut, score a one-word model twice: once letting it say only "unknown", once making it name the word.**

```text
Input               Output
1                   3.317617 1.000000
6 9 7 2             7.325892 6.000000
0 0 0 0 1 1 1 2 3
0 1 0 2 3 4 5
2 5
```

At cut 5 the list is empty. Every word is `<unk>` with probability 1, so the plain score is 1. The fair score is 6, no better than a blind guess.

## Understand The Problem

- A word that came exactly `cut` times is kept.
- $c_{unk}$ counts words of the text with repeats, not different words.
- $W - K$ also holds words that no chat has used yet.

> **Note:** Two plain scores can be compared only when both models use the same word list. The fair score can be compared for any cut.

## Coming Up With The Solution

### Example 1: a tiny language

`W = 5`, train `0 0 0 1`, test `0 4`, cut 2. Word 0 is kept, so $K = 1$ and $c_{unk} = 1$. The bottom is $4 + 1 + 1 = 6$. Word 0 has 4/6 and `<unk>` 2/6. Plain: $1 / \sqrt{8/36}$, about 2.12. Four words are outside, so word 4 has 2/24, and the fair score is about 4.24.

**Why this example?** One known and one unknown word show where the two scores part.

### Brute force

For every cut, build the list again and loop over all test words. With 50 cuts that is some 10 million slow steps.

### Optimal

Count `train` once and look up the count of each test word once. For one cut, compare the counts with it: this gives $K$, $c_{unk}$ and the test words outside. Take the mean surprise. The fair one adds the share of outside words times $\ln(W - K)$.

## Writing The Solution

Read the input, call `unknown_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N + q * (W + M)) and the extra space is O(W + M).

Common mistake: Sharing `<unk>` only among the unknown words seen in the test. The model cannot know them before.

**If a score improves when the model says less, make it say the word.**
