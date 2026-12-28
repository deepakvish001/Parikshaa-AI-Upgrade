## Problem

**Count the pairs of essays whose shared words are a large enough part, and the groups that they form.**

```text
Input       Output
1           2 2 2
4 3 5 2
4 1 2 3 4
4 1 2 3 5
2 7 8
3 7 8 8
```

Essays 0 and 1 have the words 1 to 5 between them and share 1, 2 and 3. That is 3 of 5, and equal is enough.

## Understand The Problem

- Repeats inside an essay do not count, also when we ask if a word is common.
- Common words leave the shared part and the sizes too.
- A chain is enough for a group, even if its ends share nothing.

> **Note:** The rule has a dark side. When more than `common` essays are exact copies, all their words are common and the group disappears. A real jury would first take out exact copies.

## Coming Up With The Solution

### Example 1: three essays

Essays {1, 2}, {2, 3}, {2, 3, 4}. The list of word 2 gives the pairs (0,1), (0,2), (1,2), the list of word 3 gives (1,2) again. So (1,2) shares 2 words, and its parts are 2 + 3 - 2 = 3 words: 2/3.

**Why this example?** It shows that the number of times a pair comes up is the shared part itself.

### Brute force

Compare each essay with each. For 12,000 essays that is 72 million set comparisons, minutes of work.

### Optimal

Sort the entries by word. An entry and the one `step` places later have the same word exactly when both essays are in that word's list; do this for each step below `common`. Every pair gets one number, and counting equal numbers gives the shared words. Test with whole numbers and join the pairs that pass.

## Writing The Solution

Read the input, call `copied_essays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W log W + W · common) and the extra space is O(W · common).

Common mistake: Dividing and comparing with a decimal like 0.6. A pair exactly on the line can fall on the wrong side.

**Let the rare words tell you which pairs are worth a look.**
