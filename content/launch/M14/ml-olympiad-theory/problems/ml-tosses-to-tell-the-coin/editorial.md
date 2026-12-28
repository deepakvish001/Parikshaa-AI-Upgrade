## Problem

**Find the smallest number of tosses with which the best possible decision names the wrong coin with chance at most delta.**

```text
Input              Output
2                  3 2 3.520000000e-01
0.4 0.6 0.5 0.36   0 1 2.000000000e-01
0.1 0.5 0.2 0.25
```

With three tosses of coins 0.4 and 0.6 the error is 0.064 + 3 * 0.16 * 0.6 = 0.352.

## Understand The Problem

- All orders with the same number of heads speak equally, so only the count matters.
- The bag matters: a rare coin needs stronger proof.
- The two kinds of mistake are added with their weights, not limited one by one.

> **Note:** To halve the gap `q - p` takes about four times the tosses. This holds for comparing two models on test rows as well.

## Coming Up With The Solution

### Example 1: coins 0.5 and 0.9, equally likely

Two tosses. Chances of 0, 1, 2 heads: A gives 0.25, 0.5, 0.25 and B gives 0.01, 0.18, 0.81. The smaller ones add to 0.44, half of it is 0.22. The middle line of 1.4 heads and the likelihood both say: B only with two heads.

**Why this example?** It shows that the error is the overlap of two rows of numbers.

### Brute force

Sum all counts of heads for n = 0, 1, 2 and so on. For an answer of a million that is $5 \cdot 10^{11}$ terms.

### Optimal

Whoever sees more tosses can ignore the last one, so $e(n)$ never rises and halving works. For one `n` the best decision takes the likelier coin at each count, and the error is the sum of the smaller parts. Get each coin's chances from log steps around its peak and divide by their sum: no factorial, no underflow. At the smallest `n` no tie can occur: with a tie the last toss would not have changed any decision, and `n - 1` would do.

## Writing The Solution

Read the input, call `tosses_needed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W log N) for the answer N, with W counts of heads between and around the two peaks and the extra space is O(W).

Common mistake: Placing the line halfway between `p` and `q`. That is right only when `p + q = 1` and the bag is fair.

**The overlap of two distributions is a wall that no clever method gets past.**
