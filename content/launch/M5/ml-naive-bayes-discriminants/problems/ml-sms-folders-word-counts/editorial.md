## Problem

**Learn word counts from sorted SMS and use them to choose a folder for each new SMS, with its score and its number of unknown words.**

```text
Input                    Output
1                        0 -3.69717826 0
2 2 2 1                  1 -2.19722458 1
0 Win a prize! Win now
1 Call me now
WIN now
call bank
```

Folder 0 has 5 words and the vocabulary has 6, so its divisor is 11. "win" came twice and "now" once: 1/2 · 3/11 · 2/11 has the log -3.69717826.

## Understand The Problem

- Repeats count, both in training and in the new SMS.
- The vocabulary comes from the training SMS of all folders together, never from the new ones.
- A folder with no training SMS has share 0, so its score is `-inf`.

> **Note:** A training SMS made only of marks adds no words, but it still counts in the share of its folder.

## Coming Up With The Solution

### Example 1: two small folders

Folder 0 holds "tea tea milk" and folder 1 holds "milk", alpha is 1, so V is 2. The divisors are 5 and 3. For "tea rice", "rice" is skipped. Folder 0 gives 1/2 · 3/5 = 0.3 and folder 1 gives 1/2 · 1/3 = 0.167. Folder 0 wins with 1 skipped word.

**Why this example?** It has a repeat, an unknown word and a word that one folder never saw.

### Brute force

One dictionary for each folder and one log for each word and folder. With 20 folders and tens of thousands of words, that is over half a million lookups and logs.

### Optimal

Number the words with a dictionary. The pair of folder and word becomes `folder * V + word`, so one `bincount` fills the whole table. Take the logs once. For the new SMS, keep one long array of known words and one of their owners; a weighted `bincount` over the owners adds the logs for each folder.

## Writing The Solution

Read the input, call `sort_texts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all words · K) and the extra space is O(K · V + known words of the new SMS · K).

Common mistake: Building the vocabulary from the new SMS too. V changes, so every chance changes, and a word nobody knows starts to push SMS towards the folder with fewer words.

**Learn the list of words first, close it, and only then read the new messages.**
