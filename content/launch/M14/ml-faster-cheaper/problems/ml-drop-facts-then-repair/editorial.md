## Problem

**Remove facts one by one, each time the one whose loss the others can best make up for, and give the order, the rises and the last weights.**

```text
Input    Output
1        1
4 2 1    2.000000
10 0 4   0.500000 0.000000
0 1 1
10 0 6
0 1 3
```

Fact 0 has the small weight 0.5 but its numbers are 10, so removing it costs 12.5; fact 1 has weight 2 and costs only 2.

## Understand The Problem

- The rise is measured after the other weights have moved.
- Each round starts from the repaired weights of the round before.
- Rises that are equal up to rounding go by the fact's number.

> **Note:** In a neural network the same formula uses the second derivatives of the loss. There it is only near the truth, because the loss is not a perfect bowl; here it is exact.

## Coming Up With The Solution

### Example 1: two alike facts

Let the table of column products divided by n be 1, 0.6 / 0.6, 1, and the weights 1 and 1.4. Its inverse has 1.5625 on the diagonal. Removing weight 1 costs 1 / 1.5625 = 0.64, not 1, and the other weight moves to 1.4 + 0.6 = 2.

**Why this example?** The numbers show how a like fact takes over part of the work.

### Brute force

Fit the model again for each fact in each round: about 5,000 fits with 1,000 rows and 100 facts.

### Optimal

Let `A` be the inverse of the table of column products. The cheapest step that brings weight `j` to 0 is minus `w[j] / A[j][j]` times column `j` of `A`, and the rise is `w[j]` squared over `A[j][j]`, over `n`. All rises come from one line. After the cut, take column `j` times row `j` over `A[j][j]` away from `A`: this is the inverse for the facts that are left.

## Writing The Solution

Read the input, call `trim_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2 + d^3 + cut · d^2) and the extra space is O(d^2).

Common mistake: Judging a fact by its weight alone, or as if the others stood still. A fact with a near twin looks important and is almost free to remove.

**The price of a cut is what the others cannot repair.**
