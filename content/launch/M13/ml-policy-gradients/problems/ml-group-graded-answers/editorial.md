## Problem

**Turn the marks of answers to the same question into a clipped loss with a leash to a reference model, and give its value and its full slope for the last layer.**

```text
Input             Output
1                 0.052325
2 1 2 2 0.2 0.4   -0.417604 0.417604
5 1.0
5 0.0
0 0 1.0
1 1 1.0
1.098612 0.0
1.098612 0.0
0.0 0.0
```

The two pushes together give (-0.5, 0.5). The leash works against them with 0.4 times 0.205990.

## Understand The Problem

- A question whose answers all got the same mark says nothing about which answer is better.
- Each answer weighs the same, however many tokens it has.
- The leash acts on every token: clipped, unclipped, and in questions with equal marks.

> **Note:** Dividing by the spread makes easy and hard questions push with the same strength. The price: a question with 1 right answer in 100 gives that answer an advantage near 10.

## Coming Up With The Solution

### Example 1: the slope of the leash

Chances 0.8 and 0.2, reference 0.5 and 0.5. The log ratios are 0.4700 and -0.9163. Their mean under the chances is 0.8 * 0.4700 - 0.2 * 0.9163 = 0.1927. The slopes are 0.8 * (0.4700 - 0.1927) = 0.2218 and 0.2 * (-0.9163 - 0.1927) = -0.2218. They add up to 0, as slopes for softmax scores must.

**Why this example?** It uses a formula many people get wrong by leaving out the mean.

### Brute force

One token at a time, one number of W at a time: 8,000 tokens with 72 weights and three softmaxes each. Finding the other answers to the same question costs another N * N looks.

### Optimal

The slope of p(v) for the score z(u) is p(v) * (1 if u = v) - p(v) * p(u). Put into the sum of p * log(p / q), this gives p * (log(p / q) - KL), because the slopes of log p, weighed by p, add up to 0. The free part gives -A * r * (one-hot - p). Add both rows, weigh them by 1 / (N * length), and one product with H gives the slope for W. Work with log chances throughout, so that no chance is ever 0 inside a log.

## Writing The Solution

Read the input, call `group_lesson`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N log N + K * d * V) and the extra space is O(K * V).

Common mistake: Testing `std > 0`. Three marks of 0.1 have a computed mean of 0.10000000000000002 and a spread of about 1e-17, and the division makes advantages of size 1 out of nothing.

**The marks push, the reference pulls, and both speak through one row of slopes a token.**
