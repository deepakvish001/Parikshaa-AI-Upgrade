## Problem

**Drop the stop words of a review, except those on the keep list, and tell what share of the words is left.**

```text
Input                         Output
2                             kapda accha nahi bhai
5 kapda accha nahi hai bhai   0.800000
4 hai ka nahi aur             rang
1 nahi                        0.250000
4 rang ka kya hai
3 hai ka kya
0
```

The review `kapda accha nahi hai bhai` has two stop words, `nahi` and `hai`. The keep list saves `nahi`, so four of five words stay and the share is 0.8.

## Understand The Problem

- `keep` is stronger than `stop`.
- Capital letters do not matter when words are compared, but they stay in the answer.
- The share counts every word, also the repeated ones.

> **Note:** Stop words make up a big part of any text, so dropping them makes the later tables much smaller. The danger is in the short words that carry the meaning.

## Coming Up With The Solution

### Example 1: a review of a bedsheet

The review is `Rang nahi gaya aur AUR kya` with stop words `aur nahi kya` and keep word `nahi`. The words that really go are `aur` and `kya`. Left are `Rang nahi gaya`, 3 of 6 words, so the share is 0.5.

**Why this example?** It has a capital stop word, a repeated one and a saved one, all in six words.

### Brute force

Walk through both lists for each word. With 20,000 words and 20,000 stop words that is 400 million comparisons.

### Optimal

The two lists can be turned into one before you start: the stop words without the keep words, in small letters. A set tells at once whether a word is inside it. Then one pass over the review is enough, and the share is one division, guarded for the empty review.

## Writing The Solution

Read the input, call `drop_stop_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + s + k) and the extra space is O(n + s + k).

Common mistake: Putting `w.lower()` into the answer. The comparison needs small letters, the shop wants the word as it was written.

**Decide with the small-letter copy, return the word itself.**
