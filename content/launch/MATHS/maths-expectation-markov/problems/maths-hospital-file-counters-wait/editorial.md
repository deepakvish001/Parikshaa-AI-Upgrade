## Problem

**Find, for each question, the expected number of days to get from counter x to place y.**

```text
Input     Output
4 3       9
100 0 1   6
50 50 2   1
50 0 1
100 0 1
1 5
3 5
1 2
```

The four counters cost 1, 2, 5 and 1 days on average. A question adds the costs from x to y - 1.

## Understand The Problem

- `f[i]` and `s[i]` are percents; the rest is the send-back chance.
- A send-back goes to `b[i]`, never forward.
- One day passes on every try, also a "come tomorrow" day.

> **Note:** The real values can be huge, so they are printed modulo a prime. Dividing by f percent is multiplying by an inverse.

## Coming Up With The Solution

### Example 1: two counters with one send-back

Counter 1 has f = 50 and stays otherwise, so T1 = 2. Counter 2 has f = 50 and sends back to 1 otherwise. Then T2 = 1 + 0.5 · (2 + T2), so T2 = 4. From counter 1 to the end takes 6 days.

**Why this example?** It shows that a fall costs the climb back and then the same counter again.

### Brute force

Write one equation per counter and solve them together for every question. That is far too slow for 30000 counters.

### Optimal

The file cannot skip a counter, so reaching y from x means reaching x+1, x+2, ..., y in turn. By linearity the expected days add up: T(x) + ... + T(y-1). Look at one day at counter i. It always costs 1. With chance s we still need T. With chance g we are sent to b, need S[i-1] - S[b-1] days to return, then need T again. So T = 1 + s T + g (S[i-1] - S[b-1] + T), which gives f T = 1 + g (S[i-1] - S[b-1]). Each counter takes O(1) with prefix sums S, and each question is one subtraction.

## Writing The Solution

Read the input, call `counterDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hospital-file-counters-w-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: forgetting that after the fall you still need the whole T(i) again.

**Name the time to gain one new step; its equation uses only the steps already known.**
