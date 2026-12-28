## Problem

**Move the weights through all the steps when every weight divides the rate by the root of its own sum of squares.**

```text
Input          Output
1              0.12397217 1.00000000 0.95833333
2 3 0.5 0.1    0.09803922 5.00000000 0.83333333
1.0 1.0 1.0
3.0 0.0 0.3
4.0 0.0 -0.4
```

Weight 1 has the sum 9, then 25. Its steps are 3 times 0.5/3.1 and 4 times 0.5/5.1, together 0.876, so it goes from 1 to 0.124.

## Understand The Problem

- A column of `grads` belongs to one weight, a row to one step.
- The square of the present gradient is in the sum before the step is taken.
- The second answer is the rate itself, without the gradient.

> **Note:** The sum only grows, so the rate can only fall. That is good for rare features in text data and bad for long training, where the steps can die out.

## Coming Up With The Solution

### Example 1: two knobs, one loud

`lr` 1, `eps` 1. Gradients (4, 0) and then (3, 2). After step 1 the sums are 16 and 0, rates 1/5 and 1. After step 2 the sums are 25 and 4, rates 1/6 and 1/3. The weights moved by 0.8 + 0.5 = 1.3 and by 0.667.

**Why this example?** The second knob slept for a step and still has twice the rate of the first.

### Brute force

For each step, add up all earlier squares again. With 20,000 steps in one column that is 200 million additions.

### Optimal

The new sum is the old sum plus one square. So `d` sums are all the memory you need: add the row of squares, turn the sums into rates, move the weights. Every line works on the whole row at once.

## Writing The Solution

Read the input, call `tired_knobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * d) and the extra space is O(d).

Common mistake: Summing over the whole row, which gives one common rate. Then a loud weight slows down all the others, and the idea is lost.

**Remember how hard each weight was pushed, and let that alone decide how far it still turns.**
