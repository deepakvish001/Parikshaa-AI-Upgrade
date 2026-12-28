## Problem

**Switch off the entries whose draw is below the rate, rescale the others in training, and leave everything alone in evaluation.**

```text
Input                  Output
1                      2.50000000 0.00000000 -1.25000000
2 3 0.20               10.00000000 0.50000000 0.00000000
2.00 4.00 -1.00        2.00000000 4.00000000 -1.00000000
8.00 0.40 3.00         8.00000000 0.40000000 3.00000000
0.5000 0.1000 0.2000
0.9000 0.7000 0.0500
```

Two draws are below 0.2, so 4 and 3 become 0. The other four are divided by 0.8. The second half of the output is `x` itself.

## Understand The Problem

- Every entry has a draw of its own; rows and columns do not matter.
- A draw equal to the rate keeps the entry.
- The same `x` is used again for evaluation, so it must come out unharmed.

> **Note:** The rescaling happens in training so that the finished model needs no change at all when people use it.

## Coming Up With The Solution

### Example 1: four lamps

Entries 3, 6, 9, 12 with rate 0.25 and draws 0.3, 0.1, 0.25, 0.8. Only 6 is switched off. The others are divided by 0.75: 4, 0, 12, 16.

**Why this example?** It has a draw exactly at the rate, the one place where the comparison sign matters.

### Brute force

Visit each entry in two loops, compare its draw and write the new number. For 20,000 entries this is quick, but a real layer has millions.

### Optimal

An entry survives with chance 1 minus the rate. Without rescaling its average would fall to that share of `x`. Dividing by the same share brings the average back to `x`. In code, compare `draws` with the rate once, take the divided array where the answer is yes and 0 where it is no. Evaluation returns a copy.

## Writing The Solution

Read the input, call `drop_and_rescale`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Writing the zeros into `x` itself. The next call then starts from damaged numbers.

**Drop and rescale in training, do nothing in evaluation.**
