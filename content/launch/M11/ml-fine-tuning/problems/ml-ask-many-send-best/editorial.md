## Problem

**Find exactly what is sent when a model is asked n times and the reply with the best reward wins.**

```text
Input     Output
2         0.375000000 0.250000000 0.375000000
3 2 2.8   2.500000000 0.130812036 4
3 1 3     0.000000000 1.000000000
1 2 1     2.000000000 0.000000000 0
2 3 4
5 2
0 1
```

The two replies of reward 3 have equal weights, so they share 0.75 equally; the last 0.25 is the chance that both draws gave reward 1.

## Understand The Problem

- A tie goes to the reply drawn first, not to the one listed first.
- A weight of 0 means the reply never comes, even if its reward is the highest.
- The fourth value asks for the mean reward, not for the chance of the best reply.

> **Note:** This is a strong baseline for preference training. The KL is at most log n, so the reply improves while the model's habit moves only a little.

## Coming Up With The Solution

### Example 1: two rewards

Reward 8 comes with chance 0.2 and reward 3 with 0.8. With 2 draws, both give 3 with chance 0.64. So 8 is sent with chance 0.36 and the mean is 3 · 0.64 + 8 · 0.36 = 4.8.

**Why this example?** One subtraction from 1 is enough here; with more rewards, each needs the difference of two powers.

### Brute force

Follow the draws one after another and update the chance of every reply being the best so far. For 100,000 draws and thousands of replies this is far too slow.

### Optimal

The best of n rewards is at most r exactly when every draw is at most r, so its chance is F(r)ⁿ. Subtract the same power for the rewards strictly below r to get the group's chance. The first draw from this group is one of its members in proportion to p. So q/p is one number for the whole group, and the KL needs only group sums. The mean equals the top reward minus gaps times F(r)ⁿ. These powers fall as n grows, so the mean rises and halving finds the smallest n.

## Writing The Solution

Read the input, call `best_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m + m log(draws)) and the extra space is O(m).

Common mistake: Splitting a tie equally. A reply that comes three times as often is also first three times as often.

**For the best of many draws, ask when all of them stay below a line.**
