## Problem

**Give the log chance of each ending after the same long passage.**

```text
Input       Output
1           -0.693147
2 1 1 2 3   -1.386294
0 0         -1.233453
1 1
2 0 1
2 1 1
0
1
0
0
1
1
0 1
```

After `0 0` both words are equally likely, so the first word always costs 0.693147. After a further `1` the mean value is 1/3 and word 1 becomes a little more likely.

## Understand The Problem

- The output at one position judges the word at the next one.
- So the last word of an ending is judged but never read.
- Endings are independent and may have different lengths.

> **Note:** The score is a sum, so longer endings usually get smaller ones. Many tests divide by the length; here we do not.

## Coming Up With The Solution

### Example 1: two short endings

Passage of 4 words, endings of 3 and 2 words. Reading all again takes 4 + 2 and 4 + 1 words: 11. Keeping the passage takes 4, then 2, then 1: 7 words.

**Why this example?** It shows that only the words before the last one of an ending are read.

### Brute force

Join passage and ending and run the model from the start. With 3,000 words of passage and 1,500 endings that means 1,500 tables of 9 million attention scores, far too slow.

### Optimal

Keys and values of the passage depend only on its words and positions, so compute them once. The last passage word gives the chances of every first word. For an ending, compute its rows with positions from `n`, join its keys and values to a copy of the shared ones, and hide the ending's later words from the earlier ones. Work with logarithms: take the maximum off before `exp`, and never take the `log` of a finished softmax.

## Writing The Solution

Read the input, call `score_endings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * (n + L) * h + S * h * V), S = all ending words, L = longest ending and the extra space is O(L * (n + L) + n * h).

Common mistake: Restarting positions at 0 for each ending. The words are right but stand at the wrong place, so all chances shift.

**What does not depend on the ending is worked out once and only read afterwards.**
