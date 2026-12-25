## Problem

**Count the minutes up to `T` in which the shuttle can open its doors at the last platform.**

```text
Input      Output
4 2 1 12   3
OXX
O
2 3 2
1 2 1
1 3 2
2 3 1
```

The minutes after each platform are 2, 3, 4, then 3, 6, then 4, 6, 7, 9, then 6, 9, 12. The answer is 3.

## Understand The Problem

- Only the set of possible minutes matters, not how we got there.
- A train that finds open doors does not wait.
- Minutes after `T` can be dropped at once, as time never goes back.

> **Note:** The two tracks make the set grow, so trains do not simply merge into a few.

## Coming Up With The Solution

### Example 1: waiting by adding

Let minutes 2, 3 and 4 be shut, and let trains come at minutes 1 and 3. Written from minute 5 down to 0, the shut mask is 011100 and the waiting train is 001000. Their sum is 100100. The top 1 is at minute 5, the first open minute. The other 1 lies inside the shut run, and we clear it. The train of minute 1 stays. So the shuttle leaves at 1 or 5.

**Why this example?** The run has 3 minutes, but we never used its length.

### Brute force

Keep a yes or no for each minute and try both tracks: 30000 · 100000 is 3 billion steps.

### Optimal

Write the set as a number with `T + 1` bits. Riding is `now << a | now << b`. For the wait, let `wall` be the shut minutes. In `(come & wall) + wall`, a run with a train inside overflows, and its carry stops in the first open minute. A run without a train stays as it is, and clearing the shut minutes removes it. Each platform costs a few passes over `T / 64` words.

## Writing The Solution

Read the input, call `doorMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:metro-shuttle-shut-doors-carry-run]]

The time complexity is O(n · T / 64) and the extra space is O(p · T / 64).

Common mistake: adding word by word and losing the carry between words.

**An addition is a fast way to push bits to the end of their run.**
