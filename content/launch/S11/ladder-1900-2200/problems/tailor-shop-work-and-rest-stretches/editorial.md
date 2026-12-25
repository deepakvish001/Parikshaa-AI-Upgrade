## Problem

**Choose open and closed days so that every stretch has a legal length and the total earning is as large as possible.**

```text
Input         Output
6 1 2 1 1     22
5 4 1 6 7 2
```

With closed stretches of exactly 1 day and open ones of at most 2 days, the pattern open, open, closed, open, open, closed keeps the four large days.

## Understand The Problem

- A stretch is a whole run, so two open stretches never touch each other.
- The last stretch must also be legal, so the answer is read only from states that end at day n.
- When no plan exists, print `-1`.

> **Note:** Earnings are never negative, but the limits can force you to close good days.

## Coming Up With The Solution

### Example 1: fixed rest of two days

Take 4 days with earnings 0, 0, 9, 9 and every stretch exactly 2 days. Closed, closed, open, open earns 18. Starting with open days would earn 0.

**Why this example?** It shows that the plan may start with a closed stretch, and that the order of kinds changes the sum.

### Brute force

Try all 2^n patterns of open and closed days and check the runs. This stops being possible near n = 25.

### Optimal

Let `work[i]` be the best total of the first i days when day i ends an open stretch, and `rest[i]` the same for a closed one. `work[i]` is the maximum of `rest[j] + pre[i] - pre[j]` for j from i-b to i-a. `rest[i]` is the maximum of `work[j]` for j from i-d to i-c. Both windows slide forward, so keep a decreasing deque for each. Impossible states never enter a deque.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-shop-work-and-rest-stre-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating an impossible state as 0. Then broken plans win and `-1` is never printed.

**A transition over a sliding range of earlier states is a deque, once the key does not depend on i.**
