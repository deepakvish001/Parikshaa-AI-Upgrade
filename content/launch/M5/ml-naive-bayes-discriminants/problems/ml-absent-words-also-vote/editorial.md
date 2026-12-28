## Problem

**Score every folder for a new SMS, using both the words it has and the words it lacks, and choose the best folder.**

```text
Input       Output
1           0 -1.67397643 -2.77258872
4 2 2 2 1   1 -2.77258872 -1.67397643
0 1 0
0 1 1
1 0 1
1 0 0
1 0
0 0
```

For the SMS `1 0`, folder 0 gives 1/2 · 3/4 · 1/2 = 0.1875, whose log is -1.67397643. Folder 1 gives 0.0625, so folder 0 is chosen.

## Understand The Problem

- A `0` in a new SMS is a fact, not a missing value: it adds a term as well.
- `alpha` keeps every chance strictly between 0 and 1, so no log is ever of 0.
- The scores are logs, so they are negative and the largest is the one nearest to 0.

> **Note:** The model treats the words as independent inside a folder. That is rarely true, but the choice of folder is often right anyway.

## Coming Up With The Solution

### Example 1: a list with one word

Folder 0 has 3 SMS, all with the word; folder 1 has 1 SMS without it; alpha is 1. The chances are 4/5 and 1/3. For an SMS without the word the products are 3/4 · 1/5 = 0.15 and 1/4 · 2/3 = 0.167, so folder 1 wins.

**Why this example?** It shows an absent word beating a folder that is three times larger.

### Brute force

Three loops over new SMS, folders and words add one log at a time. It is right, but plain Python does over a million small steps at the limits.

### Optimal

Count the words of each folder once and make the tables log p and log(1 - p), both with shape `(K, V)`. For one SMS the present words pick from the first table and the absent words from the second. `Q` times the first table turned, plus `1 - Q` times the second turned, does this for all SMS together. Then add the log share of each folder.

## Writing The Solution

Read the input, call `score_messages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + mK) V) and the extra space is O((n + m) V).

Common mistake: Using only the matrix product with `Q`. Then an SMS with none of the words gets the same score as its folder share.

**In a yes or no model, every no is counted too.**
