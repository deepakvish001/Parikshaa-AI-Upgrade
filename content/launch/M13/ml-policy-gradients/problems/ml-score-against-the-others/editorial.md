## Problem

**Compare every slogan with the others of its stall and turn that into a loss and its slope for all scores.**

```text
Input          Output
1              0.202733
4 1 2          3.000000 -1.500000 -1.500000 0.000000
7 3.0          -0.500000 0.500000
0              -0.125000 0.125000
1              -0.250000 0.250000
0.0 0.0        0.000000 0.000000
7 0.0
1
1
0.0 1.098612
7 0.0
1
1
0.0 0.0
2 5.0
0
1
1.0 0.0
```

Only stall 7 counts. The advantages 3, -1.5 and -1.5 are divided by 3, and each multiplies the token's one-hot minus the chances, with a minus sign.

## Understand The Problem

- The advantages of a stall always add up to 0.
- A stall counts once, whether it has two slogans or two hundred.
- A place with mask 0 may hold any token and any scores: it has no slope.

> **Note:** The own mark must stay out of the baseline. A baseline that depends on the slogan itself is no longer fixed, and with the full mean the push becomes too small by the factor (n - 1) / n.

## Coming Up With The Solution

### Example 1: a stall of three

Marks 4, 1, 1. The sum is 6. The others of the first slogan have (6 - 4) / 2 = 1, so its advantage is 3. For the other two it is 1 - (6 - 1) / 2 = -1.5. With a second stall of two slogans G is 2, so the first slogan has the weight -3 / (2 * 3) = -0.5 in front of its log chances.

**Why this example?** It shows both divisions, by the stall's size and by the number of stalls.

### Brute force

For each slogan look at all slogans again. With 5,000 slogans that is 25 million looks before the first softmax.

### Optimal

`np.unique` with `return_inverse` turns stall names into small numbers, and `np.bincount` gives sums and counts. Pick them by stall to get one line for all advantages. Then one weight a slogan, times the mask, multiplies chances minus one-hot. Take the largest score away before `exp`.

## Writing The Solution

Read the input, call `slogan_lesson`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N log N + N * T * V) and the extra space is O(N * T * V).

Common mistake: Averaging over all slogans in one go. The stall with the most slogans then decides what the model learns.

**Take yourself out of the sum, and your sisters tell you what your mark is worth.**
