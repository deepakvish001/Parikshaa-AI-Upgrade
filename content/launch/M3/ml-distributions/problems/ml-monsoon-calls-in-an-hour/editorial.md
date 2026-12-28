## Problem

**Give the chance of exactly k and of at most k calls when the calls come at a steady average rate.**

```text
Input     Output
1         0.367879 0.367879
2 0.5 2   0.183940 0.919699
0 2
```

The average is 2 x 0.5 = 1. No call has the chance e^-1, and at most two calls 0.367879 + 0.367879 + 0.183940 = 0.919699 after rounding.

## Understand The Problem

- The rate is for one hour. The average grows with the time watched.
- "At most k" includes k itself.
- `k` has no upper limit from the story: 100 calls are possible, only very unlikely.

> **Note:** This is the Poisson distribution. Its variance equals its mean, so with 100 calls on average, a day usually lies within about 10 of it.

## Coming Up With The Solution

### Example 1: an average of 2

e^-2 = 0.1353. No call: 0.1353. One: 2 x 0.1353 = 0.2707. Two: 4 / 2 x 0.1353 = 0.2707. At most two: 0.6767.

**Why this example?** One and two calls are equally likely here, because going from j - 1 to j multiplies by 2 / j.

### Brute force

Give the likeliest count the weight 1, find its neighbours by ratios, and divide by the total. It is right, but the loops are long for an average of 10000.

### Optimal

Each chance is the exponential of j log(mu) - mu - log(j!). A running sum of logs gives all the log factorials up to the largest count asked. The sum of large numbers is small in the end, so its exponential is safe. A second running sum gives "at most".

## Writing The Solution

Read the input, call `call_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K + m), K the largest count asked and the extra space is O(K).

Common mistake: Starting from e^-mu and multiplying upward. From an average of about 745 on, that start is exactly 0 in a float, and everything stays 0.

**Scale the rate by the time, add logs, and take the exponential last.**
