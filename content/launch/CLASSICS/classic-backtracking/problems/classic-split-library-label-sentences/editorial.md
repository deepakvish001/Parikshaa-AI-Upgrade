## Problem

**List every way of cutting a label into words of a list.**

```text
Input       Output
bookshelf   2
4           book shelf
book        books helf
shelf
books
helf
```

`bookshelf` is `book` plus `shelf`, or `books` plus `helf`. No other cut uses only listed words.

## Understand The Problem

- Pieces cover the whole label, in order.
- A word can repeat.
- Sentences are in dictionary order, with the space first.

> **Note:** The answer is at most 4000 sentences, but the number of half built cuts can be astronomically large.

## Coming Up With The Solution

### Example 1: one dead branch

Take `sunday` with words `sun`, `sund`, `day`. After `sund` the rest is `ay`, which no word starts, so only `sun day` is left.

**Why this example?** It shows a branch that looks fine at first and leads nowhere.

### Brute force

Try each word at the front and recurse. With `aaaa...ab` and words `a`, `aa`, it explores more than 10^12 cuts and prints nothing.

### Optimal

Work from the end. A position is good if some word starting there ends at a good position, and the end itself is good. Then backtrack from position 0 and step only into good positions, so every branch ends in a sentence. Trying shorter words first also gives dictionary order, because a space is smaller than any letter.

## Writing The Solution

Read the input, call `allSentences`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-split-library-label-se-run]]

The time complexity is O(n · L + answers · n), L is the longest word and the extra space is O(answers · n).

Common mistake: marking a position as visited and never entering it again. It loses sentences that reach it in another way.

**Remember which places can finish, and search only there.**
