## Problem

**After each typed prefix, find the expected number of random hits until the slogan appears.**

```text
Input   Output
2       10 8 6 0 0
1 1
aba
abab
```

For `aba` with fair keys the sum is 8 for the word and 2 for its overlap `a`. A head start takes away the sum of the matched prefix.

## Understand The Problem

- Keys have weights, so letters are not equally likely.
- Only the longest slogan prefix at the end of the text matters.
- Once the slogan has appeared, the answer stays 0.

> **Note:** Overlaps matter: a slogan that overlaps itself takes longer to appear.

## Coming Up With The Solution

### Example 1: two keys, slogan of two equal letters

Slogan `bb` with fair keys. S(1) = 2 and S(2) = S(1) + 4 = 6. So 6 hits from nothing, and after one `b` only 6 - 2 = 4.

**Why this example?** It shows that `bb` needs 6 hits, more than 1/P = 4, because a miss costs twice.

### Brute force

One unknown per matched length gives linear equations. Solving them is cubic in the slogan, hopeless at 100000.

### Optimal

Imagine a fair bank. Before every hit a new player stakes 1 on the first letter of the slogan and keeps betting all he has on the next one. When the slogan appears, the players still alive started at the borders of the slogan, and they hold 1/P(prefix) each. The game is fair, so the expected number of hits equals that expected payout. Starting from a matched prefix, the same players are already holding money, which is subtracted. So S(j) = S(fail j) + 1/P(prefix j), and the answer is S(m) - S(state). The state is followed with KMP.

## Writing The Solution

Read the input, call `moreKeys`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toddler-typist-head-start-slog-run]]

The time complexity is O(len(w) + len(t)) and the extra space is O(len(w)).

Common mistake: using only 1/P of the slogan, or subtracting only one term for the head start.

**Waiting time for a word is a sum over its borders, and a head start is the same sum for the matched prefix.**
