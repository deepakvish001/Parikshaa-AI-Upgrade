## Problem

**Repair a loss that should count only the agent's words, each judged by the guess made before it was read.**

```text
Input               Output
1                   5.013385902
1 3 3
2 0 1
0 1 1
0.000 0.000 5.000
5.000 0.000 0.000
0.000 5.000 0.000
```

The model gives 5 to the word it has just read and 0 to the others. The true next word always has 0, so each of the two agent words costs 5.013386.

## Understand The Problem

- The scores at place `t` are about the word at place `t + 1`.
- `by_agent` describes the word that is guessed, not the place where the guess is made.
- The mean is over agent words, wherever they stand in the batch.

> **Note:** This mistake gives no error message. The loss even looks excellent, and only the answers of the trained model show that something is wrong.

## Coming Up With The Solution

### Example 1: four words

Words a b c d, the agent said c and d. The guess after b is judged by c, and the guess after c by d. With the probabilities 0.5 and 0.25 the losses are 0.693 and 1.386, and their mean is 1.040.

**Why this example?** The guess after b counts though b is the customer's word, so the mask has to move with the words.

### Brute force

Walk word by word, work out the softmax of the place before and add the loss. It is right and easy to check, but slow in Python for real batches.

### Optimal

Take the log-softmax of all places at once, with the largest score taken away first so that `exp` cannot overflow. Drop the last place of the scores and the first place of the words and the mask. Pick the log-probability of each word, multiply by the mask, add up and divide by the sum of the mask. If that sum is 0, return 0.

## Writing The Solution

Read the input, call `agent_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B T V) and the extra space is O(B T V).

Common mistake: Shifting the words but not the mask. Then the customer's reply is learnt and the agent's first word is lost.

**Scores look one word ahead, and the mask goes with the word they look at.**
