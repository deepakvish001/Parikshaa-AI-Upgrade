## Problem

**For each worn letter find the chances of its code one step earlier under the network's guess, and how far they are from the truth.**

```text
Input                        Output
1                            0.083333 0.083333 0.833333 0.115525
blank 3 2 3                  0.000000 1.000000 0.000000 0.000000
0.5000 0.2000                0.500000 0.500000 0.000000 0.693147
2 0 2 0.0000 0.0000 5.0000
2 1 1 3.0000 0.0000 0.0000
1 0 2 0.0000 0.0000 0.0000
```

Going blank in step 1 is five times as likely as in step 2, which gives 5/6; the rest is shared by the two letters that are possible.

## Understand The Problem

- `t` counts from 1, so the last step of a letter uses `betas[t - 1]`.
- For $t = 1$ the step back lands on the clean letter, and the loss is $-\log \pi_{c_0}$.
- A blank block tells nothing about its letter; a letter that is still there tells all.

> **Note:** The blank kind is the idea behind language models that fill masked words in any order.

## Coming Up With The Solution

### Example 1: even wear, two codes

Both steps hit with chance 0.5. Clean 0, worn 1. After step 1 the chances are 0.75 and 0.25. The last step to 1 has chance 0.25 from 0 and 0.75 from 1. Both products are 0.1875, so one step earlier it was 0 or 1 with chance 1/2 each.

**Why this example?** The past pulls to the clean letter and the present to the worn one; here they balance.

### Brute force

Walk the chances forward again for each letter and each clean code. That repeats the same products thousands of times.

### Optimal

Multiply the step tables once and keep every running product, with the identity for 0 steps. For letter $k$ take the table of $t - 1$ steps times the last step's column of the worn code; the sum over $j$ divides it and also tells which clean codes are possible. Set the scores of the others to minus infinity, then add logs and join them with the largest term taken out.

## Writing The Solution

Read the input, call `step_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T K^3 + n K^2) and the extra space is O(T K^2 + n K^2).

Common mistake: Softmax first and strike out later. If an impossible code holds nearly all the weight, 0 divided by 0 is left.

**Rule out the impossible first, then share the belief.**
