## Problem

**Say whether the text can be cut fully into words of the list, each usable any number of times.**

```text
Input          Output
bagpenbagink   yes
3
bag pen ink
```

The pieces bag, pen, bag and ink join to the whole text, and all of them are in the list, so the answer is yes.

## Understand The Problem

- The pieces must be in order and must cover every letter once.
- A word may repeat, and some words may stay unused.

> **Note:** Choosing one first word can block the rest, so one fixed choice is not safe.

## Coming Up With The Solution

### Example 1: the longest word is a trap

Take the text `abcd` with the words `abc`, `ab` and `cd`. Cutting `abc` first leaves `d`, which is no word. Cutting `ab` first leaves `cd`, which is a word, so the answer is yes.

**Why this example?** It shows that taking the longest word at once can lose a good answer.

### Brute force

Try every word at the front and repeat for the rest. The same rest is solved again and again. With the words `a`, `aa`, `aaa` and a text of many letters a followed by b, the number of tries doubles almost every letter.

### Optimal

Only the position matters, not how you got there. So mark each prefix length once. Length 0 is possible. For each end p, look at word lengths up to 20: if p minus that length is possible and the last letters are a word, then p is possible. There are at most 1000 times 20 checks. An interviewer may next ask for all sentences, or for a trie to avoid making substrings.

## Writing The Solution

Read the input, call `canSplit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-joined-words-clean-cut-run]]

The time complexity is O(n · L²), L is the longest word and the extra space is O(n + total letters of the words).

Common mistake: Cutting greedily, or forgetting to go back when the rest fails. Another slip is allowing each word only once.

**When only the position matters, remember one true or false for each position.**
