## Problem

**For each question, find the first day the group of branch x holds at least need books.**

```text
Input     Output
4 3 4     4 9 0 -1
3 5 2 6
1 2 4
3 4 7
2 3 9
1 8
3 10
4 6
2 20
```

Branch 1 reaches 8 books when its route to branch 2 opens on day 4. Branch 3 needs 10 and gets 16 on day 9.

## Understand The Problem

- Books are not moved; a group simply shares its total.
- A route may join two branches that are already connected.
- All questions are known before you answer.

> **Note:** Totals reach about 3·10^13, so 64-bit numbers are needed.

## Coming Up With The Solution

### Example 1: a chain that opens in the middle first

Take books 2, 3, 4, route 2–3 on day 1 and route 1–2 on day 6. Branch 1 asks for 5: on day 1 it is still alone with 2. On day 6 it joins a group of 7, so its total is 9 and the answer is 6.

**Why this example?** Branch 1 gains a whole group at once, not one branch.

### Brute force

For each question, replay the routes day by day. That is about 225 million joins at the limits.

### Optimal

Sort the routes by day and join groups with union-find. A question belongs to the group of its branch and waits in a min-heap ordered by need. A group's total only grows. When two groups merge, move the smaller heap into the larger one, add the totals, and pop while the smallest need is covered; those questions get today's day. Each question moves only a logarithmic number of times, and questions never popped stay at -1.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-van-routes-enough-book-run]]

The time complexity is O((m + q log q) log q + m log n) and the extra space is O(n + q).

Common mistake: forgetting the answer 0, or using a 32-bit total.

**When groups only grow, let the questions wait inside their group.**
