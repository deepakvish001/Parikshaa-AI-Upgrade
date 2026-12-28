## Problem

**Choose the best-scoring token in every step among those that keep the text inside the given form.**

```text
Input       Output
1           4 2 1 0 2 4
3 3 4 4 2
[7]
1 -1 -1
-1 1 2
-1 -1 -1
0 0 1
7 [ 7] [[
1 0
1 0
0 1
1 0
9 1
3 3
5 6
2 2
1 0
```

The model would start with `7`, but the form needs `[` first. After that `7` and `7]` are allowed, and at the end only the end token is.

## Understand The Problem

- A token has several characters: all of them must fit, not only the first.
- The state after a token is where its walk ended.
- Allowed does not mean finished: the text may still get stuck or run out of steps.

> **Note:** Real systems do the same with hundreds of states and a vocabulary of 100,000 tokens, on the CPU beside the model.

## Coming Up With The Solution

### Example 1: a list of ones

State 0 reads `[` to state 1; state 1 reads `1` to itself and `]` to state 2. In state 1 the word `1]` walks 1, 1, 2 and fits; the word `]1` reaches 2 and breaks at `1`.

**Why this example?** Both words use the same characters, and only the walk tells them apart.

### Brute force

Walk every word again in every step and score it with a loop. With 4000 words and 3000 steps that is 12 million walks.

### Optimal

The walk depends only on the state, so keep its result for every state you visit. All words move together: one array holds their states, and each character column is one table lookup, with an extra row for the dead state. The scores are one matrix product. A step is then a masked argmax.

## Writing The Solution

Read the input, call `write_by_the_rules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * V * d + S * V * word length) and the extra space is O(T * V + S * V).

Common mistake: Writing 0 for blocked scores. Real scores may all be negative, and then a blocked token wins.

**The model says what it likes, the mask says what it may, and the state remembers where we are.**
