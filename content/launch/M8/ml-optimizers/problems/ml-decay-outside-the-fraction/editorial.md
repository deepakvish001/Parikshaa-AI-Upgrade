## Problem

**Run the same recorded gradients with the shrinking inside the gradient and outside it, and compare both with a run that shrinks nothing.**

```text
Input                Output
1                    1.9200000
1 1 1                1.8250000
0.1 0.9 0.99 1 0.5   0.0050000
2                    0.1000000
3
```

Inside, the extra 0.5 · 2 = 1 joins the gradient 3 and is then divided by the root, so the weight changes by 0.005 only. Outside takes 0.1 · 0.5 · 2 = 0.1 directly.

## Understand The Problem

- `pull` is a difference of two final weights and may be negative.
- The outside run has the same averages as the run without shrinking.
- The inside run needs averages of its own, because its gradient depends on its own weights.

> **Note:** In plain gradient descent the two places give the same weights. They differ only because this step divides by the root of the squares.

## Coming Up With The Solution

### Example 1: a quiet and a loud weight

Two weights stand at 2, with rate 0.1, `lam` 0.5 and `eps` 1. The quiet one has gradient 0: inside takes 0.1 · 1/2 = 0.05. The loud one has gradient 99: inside takes 0.1 · (100/101 - 99/100), about 0.00001. Outside takes 0.1 from both.

**Why this example?** It shows that inside, a loud gradient almost switches the shrinking off.

### Brute force

Play every run for every weight on its own. With 15 million weight steps and three runs, plain Python needs many seconds.

### Optimal

Put the runs in the rows of one array of shape `(3, d)`. A column of strengths, `0, lam, 0` for inside and `0, 0, lam` for outside, says where each row shrinks. The step is then one formula on the whole array, and only the steps are looped over.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · d) and the extra space is O(d).

Common mistake: Taking the step first and shrinking the moved weight. That also shrinks the step itself, a little in every step.

**What goes through the fraction is scaled by the gradient's size; what stays outside is not.**
