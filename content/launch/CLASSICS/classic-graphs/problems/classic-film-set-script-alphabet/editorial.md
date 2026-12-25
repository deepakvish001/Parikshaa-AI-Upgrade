## Problem

**Find the smallest letter order under which the list of words is sorted, or report that none exists.**

```text
Input   Output
4       dtacb
ta
tcd
ac
ab
```

The three pairs give a before c, t before a and c before b. Letter d is free, so the order is `dtacb`.

## Understand The Problem

- Only letters that appear on the page belong to the answer.
- A rule comes from the first differing position of two words.
- `-1` covers both a circle of rules and a longer word before its beginning.

> **Note:** Comparing only neighbours is enough, because a list is sorted when each word is not after the next one.

## Coming Up With The Solution

### Example 1: words with one free letter

Take the words `mo`, `mn`, `n`. The first pair differs at the second letter, so o comes before n. The second pair differs at the first letter, so m comes before n. Both m and o are free; m is smaller, so it goes first, then o, then n: `mon`.

**Why this example?** It has a choice between two free letters, so the smallest-order rule matters.

### Brute force

Try every order of the letters and test whether the page is sorted under it. With 26 letters there are about 4·10^26 orders, so this can only check tiny inputs.

### Optimal

For each pair of neighbouring words find the first position where they differ; that gives one arrow from a letter to another. If there is no such position and the first word is longer, the answer is `-1`. Then place letters one by one, each time the smallest letter with no unplaced letter pointing to it, and remove its arrows. If letters remain but none is free, the rules form a circle. There are only 26 letters, so reading the words is the main cost.

## Writing The Solution

Read the input, call `scriptOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-film-set-script-alphab-run]]

The time complexity is O(L + k²), L total length, k ≤ 26 and the extra space is O(k²).

Common mistake: taking rules from later positions too. Letters after the first difference say nothing about the order.

**A sorted list is a set of before-and-after rules, and topological sort turns rules into an order.**
