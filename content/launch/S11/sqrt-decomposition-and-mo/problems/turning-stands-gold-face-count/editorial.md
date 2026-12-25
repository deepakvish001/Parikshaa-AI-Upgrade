## Problem

**After each change, say how many turning stands show gold at a given minute.**

```text
Input     Output
7         1
1 4 1 2   2
3 2       0
1 3 0 1   1
3 6
3 4
2 1
3 6
```

At minute 6 the first stand has remainder 2, which is inside its gold part, and the second has remainder 0. So the answer is 2.

## Understand The Problem

- A stand is gold when `s ≤ t mod p < s + d`.
- The minutes of the questions are not in order, so time cannot be swept.
- A removed stand no longer counts.

> **Note:** One method alone fails. Writing all minutes is costly for a short period, and testing all stands is costly for many stands.

## Coming Up With The Solution

### Example 1: one short and one long stand

Take a stand with p = 2, s = 1, d = 1 and one with p = 1000, s = 0, d = 3. The short one adds 1 to remainder 1 of the table of period 2. The long one puts +1 at minutes 0, 1000, 2000 and -1 at 3, 1003, 2003. At minute 1001 the table gives 1 and the prefix sum gives 1, so the answer is 2.

**Why this example?** It shows the two ways side by side, and that the answer is their sum.

### Brute force

Keep a list and test every stand for every question. With 20000 stands and 20000 questions that is 400 million remainders.

### Optimal

Choose the border 300. A stand with `p ≤ 300` adds 1 to each gold remainder of period p, at most 300 cells. A stand with a longer period has at most 334 gold stretches up to minute 100000. Put +1 at each start and -1 just after each end, and keep a sum for every block of 512 minutes. A question reads one cell for each short period and one prefix sum for the long ones. Removing is the same with -1.

## Writing The Solution

Read the input, call `goldCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-stands-gold-face-count-run]]

The time complexity is O(e · √T), T = 10^5 and the extra space is O(e + T).

Common mistake: stopping the stretches before minute 100000, or removing only the short stands.

**Small periods are stored by remainder, large periods are written out.**
