## Problem

**Guess each hidden word from the average of its neighbours, and return the loss of the batch and its slopes for both tables.**

```text
Input     Output
1         1.098612
3 2 1 2   0.500000 -0.500000
1 0       0.500000 -0.500000
0 1       0.000000 0.000000
0 0       0.166667 0.166667
2 -2      0.166667 0.166667
1 -1      -0.333333 -0.333333
0 0
0 1
1 1
2
```

All scores are 0, so the guess is even between three words and the loss is log 3 = 1.098612.

## Understand The Problem

- `A` holds words as neighbours, `B` holds words as answers. Only neighbours move in `A`, but every word moves in `B`.
- A message without neighbours has no average, so it is left out and not counted.
- A place where `mask` is 0 must not touch word 0.

> **Note:** The slopes for all scores of one example add up to 0: what the true word gains, the others lose.

## Coming Up With The Solution

### Example 1: one neighbour three times, another once

Word 5 has the number 3 and stands at three places, word 6 has -1 and stands at one. The average is (9 - 1) / 4 = 2. Say the slope of the average is 0.8. Each place gets 0.8 / 4 = 0.2. So word 5 gets 0.6 in all and word 6 gets 0.2.

**Why this example?** It shows the parts of a repeated word being added, which is the step most programs lose.

### Brute force

Loop over examples, words and numbers. With 8000 examples, 300 words and 20 numbers that is 48 million steps for the scores alone.

### Optimal

Give each place the part mask / count, and get all averages in one weighted sum. One matrix product gives all scores. Subtract the highest score in each row before exp. The slope of the scores is chance less truth, divided by the examples that count. Multiply it by the averages for `B`, and by `B` for the slope of each average. Then add the parts into `A` place by place.

## Writing The Solution

Read the input, call `middle_word_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n V d) and the extra space is O(n (V + L d)).

Common mistake: Adding with a plain index. When a word stands at several places, only one part is kept.

**Go back the way you came, and add up wherever a word was used twice.**
