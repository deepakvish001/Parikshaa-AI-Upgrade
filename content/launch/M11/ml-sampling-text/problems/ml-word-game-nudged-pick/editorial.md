## Problem

**Say the word with the highest score after all nudges are added and the banned words are out.**

```text
Input                  Output
2                      1 2.500000
4                      2 0.750000
2.00 1.50 3.00 -1.00
1 1 1.00
1 2
3
0.50 0.25 0.75
0
0
```

Word 2 has the highest score but is banned. The nudge lifts word 1 from 1.5 to 2.5, more than the 2 of word 0.

## Understand The Problem

- A word may be named by several nudges, and each of them counts.
- A ban is final: no score and no nudge can undo it.
- `-1` is the answer only when no word is left.

> **Note:** Chat programs offer the same two tools. A small bias makes a word a little more or less likely, and a ban removes it completely.

## Coming Up With The Solution

### Example 1: three words

Scores 1, 2, -1. Word 0 is nudged by 0.75 and again by 0.75, so it has 2.5. Word 1 stays at 2. Word 2 gets 5 and rises to 4, but it is banned. The pick is word 0 with 2.5.

**Why this example?** It holds a repeated nudge and a banned word that would win.

### Brute force

For each word, search all bans and all nudges for it. With 30,000 words and 30,000 nudges that is 900 million steps, too slow in Python.

### Optimal

Copy the scores, so the caller's array stays as it was. Add the nudges with `np.add.at`, which adds every pair, repeated words too. Put minus infinity at the banned places: it loses against every real score. `np.argmax` gives the first place of the maximum, which is the smallest word number. If that maximum is minus infinity, every word was banned.

## Writing The Solution

Read the input, call `nudged_pick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + c + b) and the extra space is O(n).

Common mistake: Writing `now[ids] += values`. NumPy reads all the old values first and then writes, so a word named three times keeps only one nudge. Setting a banned score to 0 is the other trap: 0 beats every negative score.

**Nudges add up, bans are minus infinity, and only then comes the pick.**
