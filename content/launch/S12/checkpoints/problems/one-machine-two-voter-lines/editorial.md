## Problem

**Follow the rules of the booth and report when each voter finishes.**

```text
Input       Output
6 3 1 2 4   3 6 16 13 -1 33
0 0 10
1 1 10
1 1 20
2 0 9
3 0 2
30 1 0
```

The check after the second vote lasts until minute 10. The last vote before it was a senior's, and `k` is 1, so the other line goes next.

## Understand The Problem

- `a[i]` is the arrival, `s[i]` the line, `w[i]` the patience.
- A voter can be taken up to and including minute `a[i] + w[i]`.
- A voter who goes home does not count as a vote.

> **Note:** The rules are many but each is small. Write them in the order the statement gives.

## Coming Up With The Solution

### Example 1: seniors with nobody else around

Let `k = 2`, `d = 2`, with three seniors and one other voter, all there at minute 0. Two seniors finish at 2 and 4. Now the other line goes: minute 6. The count starts again, and the third senior finishes at 8.

**Why this example?** It shows that the other voter does not wait for all seniors.

### Brute force

Before every vote, look at all voters to find who is waiting. This is `n` times `n`, about 900 million looks for 30000 voters.

### Optimal

The machine changes only when it becomes free, so move the clock from vote to vote. Keep a pointer into the arrivals and two queues. Before a choice, push every voter with `a[i] ≤ T`. Then pop gone voters from each front. A gone voter deeper in a queue can stay: the clock only moves forward, so they will be popped later. Choose by the rule, update the count of seniors in a row, count the vote, and add `r` after every `m`-th one. If both queues are empty, set the clock to the next arrival.

## Writing The Solution

Read the input, call `boothTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-machine-two-voter-lines-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting a senior towards the `k` only when somebody else is waiting. The rule speaks of the last votes, whoever was waiting.

**In a long simulation, keep the order of the steps exactly as written and remove dead entries lazily.**
