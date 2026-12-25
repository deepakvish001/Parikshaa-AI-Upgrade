## Problem

**For each audition cost, find the best expected gain.**

```text
Input     Output
3 4       13 2
10 1      10 1
4 2       5 4
7 1       13 4
1 0 5 3
```

With cost 1 it pays to wait for 7 or 10. Half the cards qualify, so two auditions are expected, the hired quality averages 8.5, and the gain is 13/2. A cost of 3 or more makes waiting useless.

## Understand The Problem

- `w[i]` is the number of cards with quality `v[i]`; cards go back after every draw.
- Every audition costs `c`, including the one that succeeds.
- The answer is the average gain under the best stopping rule.

> **Note:** Past auditions do not matter. The only question each time is whether this actor is good enough.

## Coming Up With The Solution

### Example 1: two qualities and a middle cost

One card says 12 and three say 4, and the cost is 1. Waiting for 12 takes 4 auditions on average and gains 12 - 4 = 8. Taking anyone takes 1 audition and gains 6 - 1 = 5. So she waits.

**Why this example?** It shows the trade between a better actor and more auditions.

### Brute force

Try every set of accepted cards. With 50000 rows that is impossible, and even trying each line for each cost is about 1.5 billion steps.

### Optimal

Let `V` solve `E[max(X - V, 0)] = c`. For any rule, the final gain is at most `V` plus the sum of `(X - V)+ - c` over the auditions held. Each term has average zero and stopping does not look ahead, so by Wald the sum averages zero: nobody beats `V`. The rule "hire the first X of at least V" gets exactly `V`. If `K` cards out of `W` are accepted with quality sum `S`, then `S - K V = c W`, so `V = (S - cW) / K`. The left side of the condition falls as `V` grows, so binary search finds the accepted rows.

## Writing The Solution

Read the input, call `bestGains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-auditions-stop-when-good-run]]

The time complexity is O((m + q) log m) and the extra space is O(m).

Common mistake: taking the line at the average quality minus the cost.

**The best rule with a fixed cost is a fixed line, and the line is where one more try is worth exactly its price.**
