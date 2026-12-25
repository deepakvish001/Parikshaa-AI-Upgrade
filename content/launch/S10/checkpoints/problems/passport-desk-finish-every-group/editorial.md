## Problem

**Add up the finishing minute of the desk for every group of neighbouring travellers.**

```text
Input   Output
4       115
1 4
2 3
10 1
11 5
```

Traveller 3 comes at minute 10, after the first two are done at 8. So every group that holds travellers 3 and 4 ends at 16.

## Understand The Problem

- Each group is served alone, as if the others never came.
- The officer may have to wait for a traveller.
- The answer is taken modulo 1000000007.

> **Note:** A group's finish depends on where the officer's last busy stretch begins.

## Coming Up With The Solution

### Example 1: a wait in the middle

Take travellers (0,1), (10,5), (11,1). The group of all three finishes at 16: the officer waits until minute 10, then works 5 and 1 minutes. So the stretch starts at the second traveller.

**Why this example?** Neither end of the group explains the finish.

### Brute force

Simulate the desk from every possible first traveller. That is about 800 million steps for the largest list, too slow.

### Optimal

If the busy stretch starts at `i`, the finish is `a_i` plus the work from `i` to `r`. Any other `i` gives an earlier or equal value, so the finish is the maximum over `i` in the group. With prefix sums it becomes `max(a_i - P[i-1]) + P[r]`. For a fixed `r` we need the sum of `max` over every `l`. Keep a stack of values, each with the number of starts it wins. A new value pops all smaller ones and takes their starts.

## Writing The Solution

Read the input, call `finishSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:passport-desk-finish-every-gro-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: popping values from the stack but not removing their part from the running sum.

**A queue's finishing time is a maximum, and maxima over all stretches belong to a stack.**
