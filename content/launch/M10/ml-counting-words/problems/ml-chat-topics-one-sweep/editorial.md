## Problem

**Run `S` sweeps that draw the topic of every free token again, and return the topics and each topic's word shares.**

```text
Input             Output
1                 0 1 0 0
4 2 3 2 1 1       0.333333 0.333333 0.333333
1 1               0.250000 0.500000 0.250000
0 0 1 1
0 1 1 2
0 1 1 0
0 0 0 1
0.2 0.6 0.2 0.1
```

Token 2 moves from topic 1 to topic 0, partly because the pinned token 3 of the same chat already has topic 0.

## Understand The Problem

- A token never votes for itself: it leaves the counts first.
- Later tokens see the topics drawn earlier in the same sweep.
- Pinned tokens are never drawn, but their counts pull the others.

> **Note:** The first factor asks what this chat talks about, the second how typical the word is for the topic. A topic must do well in both.

## Coming Up With The Solution

### Example 1: the word "wicket" in one chat

Two topics, `alpha` 1 and 1, `beta` 1, `V` = 2. Without the token its chat has counts 3 and 0, the word has 1 and 1, the totals are 4 and 2. Weights: 4 · 2/6 = 1.333 and 1 · 2/4 = 0.5. With u = 0.8, r = 1.467 is above 1.333, so topic 1 is drawn.

**Why this example?** The less likely topic wins here: a draw is not a maximum.

### Brute force

Count everything again for each token by walking over all tokens. With 5,000 tokens and 4 sweeps that is 100 million visits for each topic.

### Optimal

Only three cells change when a token leaves and three when it returns. Keep chat by topic, word by topic and the topic totals. The weights of all topics are one row, one column and the totals, so a token costs only `K` small steps. The loop over tokens must stay, since each draw depends on the one before.

## Writing The Solution

Read the input, call `sweep_topics`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S · n · K) and the extra space is O(D · K + K · V).

Common mistake: Working out all weights of a sweep at once from the old counts. That is faster, but another method with other results.

**Take one out, look at the rest, draw, put it back: only the counts need remembering.**
