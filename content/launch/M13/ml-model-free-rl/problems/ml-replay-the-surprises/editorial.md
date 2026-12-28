## Problem

**For each round pick `k` old orders by their priority, give each its weight, and store the new errors for the next round.**

```text
Input               Output
1                   0 3
4 2 2               0.250000 1.000000
1 1 0.5             0 3
-3.5 0.5 1.5 -0.5   0.500000 1.000000
0.25 0.9
0.2 0.9
-1.5 0.5
2 2
```

Order 0 covers half of the line and order 3 one eighth. The rarer one counts 1, the other one quarter as much, as it is seen four times as often.

## Understand The Problem

- The priorities stay fixed inside a round and change after it.
- Each piece of the line gives exactly one mark.
- The largest weight of a round is always 1.

> **Note:** One mark for each piece still gives every order the right number of picks on average, but the picks of a round are spread better than free marks.

## Coming Up With The Solution

### Example 1: one round, two marks

Priorities 1, 3, 4 with sum 8 and `u` = 0.5, 0.5. The marks are 2 and 6. The running sums are 1, 4, 8, so the picks are orders 1 and 2. With $\beta = 1$ the weights are 3/3 = 1 and 3/4 = 0.75.

**Why this example?** The largest weight belongs to a picked order, while order 0, rarer than both, plays no part.

### Brute force

Walk from order 0 for every mark. With 50,000 orders and 20,000 marks that is up to a billion additions.

### Optimal

The running sums only grow, so a binary search finds each mark. Use the search that skips equal values. The factor `n / S` is the same for all picks and cancels, so a weight is the smallest picked priority over its own, to the power $\beta$. Then write the new priorities back in order, so that the last one stays.

## Writing The Solution

Read the input, call `replay_rounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R (n + k log n)) and the extra space is O(n).

Common mistake: Storing the new error without the power $\alpha$. The first round is right, and later rounds slowly prefer the wrong orders.

**Choose more often what surprises you, and let it count less each time.**
