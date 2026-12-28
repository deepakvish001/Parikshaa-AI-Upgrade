## Problem

**Find the true fraud rate of recent days when many reports have not arrived yet.**

```text
Input            Output
1                4.736842 1.578947 9.947368
4 3
2 3 3 2
1000 1000 2000
3 1 0
6 2 1
```

The plain count says 9 in 4000 rides, 2.25 per 1000. With the delay taken into account it is 4.74.

## Understand The Problem

- `curve` gives the share known at each age through a running sum, the day itself included.
- Older than the curve means everything is known.
- The rate is per 1000 rides, so the rides are divided by 1000.

> **Note:** Without this correction a dashboard shows fraud falling every single week, and rising again when the reports come.

## Coming Up With The Solution

### Example 1: two days, one of them fresh

Half the reports come the same day, the rest the next. Yesterday 2000 rides and 6 frauds, today 1000 rides and 1. The rides count as 2 + 0.5 = 2.5 thousand. The rate is 7 / 2.5 = 2.8, and today's hidden part is 2.8 times 0.5 = 1.4 frauds.

**Why this example?** It shows both parts of the answer: a smaller bottom number and a hidden rest.

### Brute force

Search for the best rate step by step. It works, but each step reads all days, and it hides the simple answer.

### Optimal

With $h$ the sum of `rides` / 1000 times the share known, and $S$ all frauds seen, $L(p) = S \log p - p h$ plus a constant. The slope is zero at $p = S / h$. The second derivative there is $-S / p^2$, so the spread is $p / \sqrt{S} = \sqrt{S} / h$. What is waiting is $p$ times the rides not yet heard.

## Writing The Solution

Read the input, call `true_fraud_rate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c + m) and the extra space is O(c + m).

Common mistake: Correcting each day alone and taking the mean. One report on a day that is 2 percent known then becomes 50 frauds and rules the answer.

**Do not blow up the count; shrink the rides to those that could speak.**
