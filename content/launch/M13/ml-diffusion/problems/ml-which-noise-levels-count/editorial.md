## Problem

**Weight each photo's error by its day so that every form of the model's answer gives the same fair loss.**

```text
Input                      Output
1                          0.500000000 1.000000000
2 0.000 0.800 0.50 0 2 2   1.625000000
1 2
1.00 3.00
0.00 2.00
0.00 1.00
0.00 0.00
```

The weights 0.5 and 1 meet the errors 2.5 and 2, and the mean of 1.25 and 2 is 1.625.

## Understand The Problem

- `top` cuts a day's beta, and all later shares feel it.
- The weight belongs to the photo's day; the mean over photos stays plain.
- Only the difference between guess and truth is needed, never `x`.

> **Note:** Without a cap the first days have a ratio of thousands, and the model spends all its effort on photos that are almost clean.

## Coming Up With The Solution

### Example 1: one day by hand

Share 0.8, so the ratio is 4, and cap 2. Clean: 2. Noise: 2/4 = 0.5. Velocity: 2 * 0.2 = 0.4. If the noise guess is off by 1, the clean photo is off by 0.5; its squared error 0.25 times 2 is 0.5, the same loss.

**Why this example?** The last step checks the weight by the rule itself.

### Brute force

Multiply the days again for every photo. With 100,000 days and thousands of photos that is hundreds of millions of steps.

### Optimal

Cut the betas, take one running product and pick each photo's day from it. For a fixed `x`, an error `d` in the noise moves the clean photo by d / sqrt(SNR), and an error `d` in the velocity by d * sqrt(1 - share). Square these and put them into the rule.

## Writing The Solution

Read the input, call `fair_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T + N D) and the extra space is O(T + N D).

Common mistake: Using f(t) / f(0) as the share. It is right only while no beta was cut.

**Change the target, and the weight must change with it.**
