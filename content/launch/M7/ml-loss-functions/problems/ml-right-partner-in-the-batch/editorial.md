## Problem

**Match two sets of vectors by direction, in both ways, and find the slopes for the vectors as they were given.**

```text
Input         Output
1             0.65663084
1 2 2 0.200   -0.40939280 0.30704460
5             0.00000000 -1.46211716
5 7           1.09658787 0.00000000
3.00 4.00
1.00 0.00
0.00 1.00
```

The bill's scores are 3 and 4, and the wrong line is ahead. The slope of `A` is at a right angle to (3, 4): -0.4094 · 3 + 0.3070 · 4 = 0.

## Understand The Problem

- Each cost is a mean over partners, then a mean over those who have one.
- The two directions use different softmaxes of one table.
- The slope for a vector gets smaller when the vector is longer.

> **Note:** A small temperature makes scores large, so take each row's largest score off before `exp`.

## Coming Up With The Solution

### Example 1: two partners in one row

Scores 0, 0 and 0, partners 1 and 2. Each chance is 1/3 and the cost is log 3 = 1.0986. The target row is 0.5, 0.5, 0, so the slopes for the scores are -0.1667, -0.1667 and 0.3333.

**Why this example?** It shows that the target of a row with several partners is a shared one, not several rows.

### Brute force

Use loops over bills, lines and coordinates. For 1200 bills, 1160 lines and 32 numbers that is 45 million steps for the table alone.

### Optimal

Write one function for one direction: stable log-softmax, a target row with $1 / |P_i|$ at the partners, a mean over the rows that have some. Its slope for the scores is chances minus target. Run it on the table and on its transpose, add the slopes, halve them and divide by $\tau$. One product with the unit vectors of the other side gives the slope for each unit vector. Then remove the part along the vector and divide by its length.

## Writing The Solution

Read the input, call `partner_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m · dim) and the extra space is O(n · m).

Common mistake: Stopping at the unit vectors. Training still goes roughly the right way, so the fault stays hidden.

**Build the way there in small stages, and the way back builds itself.**
