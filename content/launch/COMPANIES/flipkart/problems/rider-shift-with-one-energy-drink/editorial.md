## Problem

**Choose the hours to work so that pay is largest, when each stretch has effort at most E and one stretch may have up to B.**

```text
Input       Output
5 4 7       23
2 2 3 2 2
5 3 6 4 8
```

Working all five hours needs effort 11, so some hour must be a rest. Resting in hour 2 leaves stretches of effort 2 and 7. The drink covers the 7, and only 3 rupees are lost.

## Understand The Problem

- `w[i]` is effort and `v[i]` is pay of hour `i`.
- A stretch is limited by total effort, not by the number of hours.
- The drink raises the limit of one stretch to `B`; it does not add effort that can be shared.

> **Note:** Total pay minus the pay of the rest hours is what he earns. So make the lost pay as small as possible.

## Coming Up With The Solution

### Example 1: the drink is better early

Take E = 2, B = 4, seven hours of effort 1 with pay 9, 9, 9, 9, 1, 1, 1. Use the drink on hours 1 to 4 and rest in hour 5. Hours 6 and 7 form a normal stretch. Only 1 rupee is lost, so he earns 38. A drink kept for the last stretch could not do this.

**Why this example?** It shows that the table with the drink used must continue past later rests.

### Brute force

Try every set of worked hours. With 100000 hours this is impossible. A DP that looks at every earlier rest is correct but takes about 5 billion steps when the limits are large.

### Optimal

Add a rest before hour 1 and after hour n, both paying 0. Let `f0[i]` be the least pay lost when `i` is a rest and no drink was used, and `f1[i]` when at most one drink was used. A previous rest `j` is normal if `P[i-1] - P[j]` is at most `E`. So `f0[i] = v[i] + x`, where `x` is the smallest `f0[j]` in that window. And `f1[i] = v[i] + min(y, z)`, where `y` is the smallest `f1[j]` in it and `z` the smallest `f0[j]` in the window of `B`. Both window starts only move right, so three monotone queues give each minimum in constant time on average. The answer is the total pay minus `f1[n+1]`.

## Writing The Solution

Read the input, call `bestEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-shift-with-one-energy-dr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the answer for E alone and then adding back one best rest hour. The drink can change where all the rests go.

**Choose what to give up, and give each limit its own window.**
