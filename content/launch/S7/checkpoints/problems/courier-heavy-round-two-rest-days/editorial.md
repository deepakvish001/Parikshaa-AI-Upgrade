## Problem

**Choose one round or a rest each day to earn the most.**

```text
Input         Output
5             41
3 4 2 5 1
10 2 3 30 4
```

A parcel on day 1, rest on days 2 and 3, a parcel on day 4 and letters on day 5 give 10 + 30 + 1 = 41, more than letters every day or any other plan.

## Understand The Problem

- At most one round a day.
- A parcel round needs the two previous days to be free.
- Days before the first one are free.

> **Note:** A rest is never better than a letter round unless it is kept to prepare a parcel round, because pays are never negative.

## Coming Up With The Solution

### Example 1: a four day plan

Take letters 2 2 2 2 and parcels 0 0 0 9. Working every day with letters gives 8. Resting days 2 and 3 and taking the parcel on day 4, with letters on day 1, gives 2 + 9 = 11. So 11 is the answer.

**Why this example?** It shows that giving up two days can pay.

### Brute force

Write it as recursion: for each day try rest, letters, and parcels if allowed. That is up to three branches a day, impossible for large n. Memoising on the day and the number of free days already makes it linear.

### Optimal

Let best(i) be the most from the first i days. If day i has a letter round, add it to best(i-1). If day i has a parcel round, days i-1 and i-2 are free, so add it to best(i-3). Resting never beats the letter round. Fill the table from day 1, then notice that only the last three values are read and keep three variables.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-heavy-round-two-rest-d-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using best(i-2) for the parcel round, which frees only one day.

**A rule about the last few days becomes a jump back in the recurrence.**
