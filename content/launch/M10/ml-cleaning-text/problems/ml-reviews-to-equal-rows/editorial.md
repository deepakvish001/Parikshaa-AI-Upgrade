## Problem

**Build a word list from old reviews, then write new reviews as rows of ids with one width, a mask and the unknown share.**

```text
Input                            Output
1                                4 0.500000
3 2 2 2 3                        3 1 2
4 kapda accha rang accha         1 0 0
4 rang halka kapda accha         1 1 1
2 silai kharab                   1 0 0
5 bahut accha kapda nahi accha
1 rang
```

The first new review keeps only `kapda nahi accha`, which gives `3 1 2`. The second is `rang`, unknown, and two zeros. Two of the four real words are unknown: 0.5.

## Understand The Problem

- The list comes from `train` alone. A word seen only in `new` is unknown.
- `max_words` limits the real words; ids `0` and `1` come on top.
- Padding is not a word, so it is not in the share.

> **Note:** Learning words from the new reviews would make the unknown share look better than it will be on the day the model is used.

## Coming Up With The Solution

### Example 1: a small tea stall

Old words: `chai` 3 times, `garam` 1, `adrak` 1; `min_count` is 1. The list is `chai`, `adrak`, `garam` with ids 2, 3, 4. With width 2 the review `bahut garam chai` becomes `4 2`, and nothing is unknown.

**Why this example?** The one unknown word stood in the part that was cut, so it must not enter the share.

### Brute force

Pick the largest remaining count again and again, and search the list for each word. With 50,000 different words that is over a billion steps.

### Optimal

Count with a dictionary. Sort once with the key (falling count, word). Turn the list into a dictionary from word to id, so each look-up is one step. Make a table of zeros, take the last `width` words of each review and write their ids from the left. Set the mask to one for as many places as you wrote.

## Writing The Solution

Read the input, call `reviews_to_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W + V log V + b · width) and the extra space is O(W + b · width).

Common mistake: Sorting by the count alone. Equal counts then keep the order of reading, and the same reviews in another order give other ids.

**Fix the ids once on old text, then only look them up.**
