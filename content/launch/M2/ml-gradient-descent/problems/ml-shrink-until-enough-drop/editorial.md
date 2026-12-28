## Problem

**For every start find the first step in a shrinking list that lowers the loss by enough, and the loss after it.**

```text
Input                Output
1                    1.000000000 0.011187421
1 1 3 4 0.5 0.5 10   0.000000000 0.000000000
1 0                  2.000000000 0.143129722
0.75
0
-2.4
```

From 0.75, step 2 does lower the loss, from 0.25 to 0.097, but such a long step promised more; step 1 keeps the promise.

## Understand The Problem

- The rule compares with a straight line: the longer the step, the more the loss has to fall.
- The list has `most + 1` steps, because $s_0$ itself is tried too.
- Two starts of one case can end with different steps.

> **Note:** Close to a start the loss falls by about $s \|g\|^2$. With $c$ below 1 the rule asks for only a part of that, so a short enough step is always good unless the slope is 0.

## Coming Up With The Solution

### Example 1: a miss of 0.75 with first step 4

Loss 0.25, slope 0.6, squared 0.36, c 0.5, q 0.5. Step 4 would need a loss of at most 0.25 - 0.72, which no loss reaches. Step 2 needs -0.11: no. Step 1 needs 0.07 and leaves 0.011: good.

**Why this example?** It shows a step that lowers the loss and is still refused.

### Brute force

For each start and each step, compute the loss from the rows. With 4,000 starts, 61 steps, 200 rows and 6 features that is about 300 million small steps, too slow in plain Python.

### Optimal

Put all misses in a table with one column a start. The slopes of all starts are one matrix product, and so is the change of the misses per unit of step, `X @ G`. For a new step only subtract a multiple of that table and take means of the columns. A mask holds the starts that still wait; a start that is content stores its step and leaves the mask.

## Writing The Solution

Read the input, call `first_good_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n p (d + most)) and the extra space is O(n p).

Common mistake: Shrinking one shared step until all starts are content. The easy starts then crawl for the sake of the hardest one.

**Try long, ask for a fair drop, shrink only when the answer is no.**
