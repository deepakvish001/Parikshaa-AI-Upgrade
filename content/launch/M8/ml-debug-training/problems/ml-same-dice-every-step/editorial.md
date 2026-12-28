## Problem

**Repair a training with random batches and dropout so that all its steps draw from one running stream.**

```text
Input              Output
1                  1.00000000 0.00000000
2 1 1 2 1          1 1
1.0000 0.00 0.00
0.00
1.00 1
-1.00 0
```

The stream gives 0.514 for the first pick, 0.176 for the feature and 0.309 for the second pick. So complaint 1 and then complaint 0 is picked, each once.

## Understand The Problem

- A seed fixes the whole stream, not one draw. The generator's state says how far you have come.
- Each step takes `size` numbers for the picks and then `d` numbers for the features.
- A complaint picked twice in a batch counts twice in the sums.

> **Note:** The loss of the few picked complaints falls nicely, so the training log alone looks healthy.

## Coming Up With The Solution

### Example 1: a stream 0.1, 0.8, 0.6, 0.3, with one pick and one feature a step

Step 1 takes 0.1 and 0.8, step 2 takes 0.6 and 0.3. The found program takes 0.1 and 0.8 in both steps, so 0.6 and 0.3 are never used.

**Why this example?** It shows that the numbers are random and still say the same thing every time.

### Brute force

Write down the whole stream first and walk along it with a pointer. It is right, but plain loops over the picks are slow.

### Optimal

Make one `Dice(seed)` before the loop and use it for both kinds of draws. Its state moves on, so no number comes back.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · size · d) and the extra space is O(n · d).

Common mistake: Making a second generator with the same seed for the features. Picks and features then use the same numbers.

**Seed once, then let the stream run.**
