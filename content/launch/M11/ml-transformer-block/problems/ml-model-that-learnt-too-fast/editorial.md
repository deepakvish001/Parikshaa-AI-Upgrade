## Problem

**Repair a loss that rewards the model for the word it has just read, counts filler and breaks on large scores.**

```text
Input     Output
1         4.035976 2
1 3 3 0
1 2 1
0 4 0
0 0 4
0 4 0
```

The model copies, so each true next word has score 0 against a 4 and costs 4.035976. The broken program compares with the copied word and reports about 0.036.

## Understand The Problem

- Place `t` has already read word `t`, so only word `t + 1` is a real question.
- `pad` is never a target, and the last place has none at all.
- The count belongs to the whole batch, not to one letter.

> **Note:** A loss that is too good, too early, is a bug report. The training code of a model is most often wrong in how inputs and targets are lined up.

## Coming Up With The Solution

### Example 1: a short letter

Words 5, 8, pad. Place 0 must guess 8: say its chance is 0.25, a loss of 1.386. Place 1 would have to guess filler: left out. Place 2 is the last. The loss is 1.386 over 1 place, not 0.462 over 3.

**Why this example?** It shows all three cases of a place in one row.

### Brute force

Walk through each letter and add a term for each real next word. The work is the same as in the fast form, but plain Python is far slower.

### Optimal

Cut the last place off the scores and the first word off the ids: now equal positions belong together. Subtract the largest score of each row before the exponential, so the largest power is 1 and the sum is never 0. Then log p needs no division. Zero the filler terms, add the rest, divide by their number, and return 0 if there are none.

## Writing The Solution

Read the input, call `next_word_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B T V) and the extra space is O(B T V).

Common mistake: Leaving filler out of the sum but still dividing by all places. The loss then falls when letters get shorter.

**Before you trust a loss, ask what each place already knows.**
