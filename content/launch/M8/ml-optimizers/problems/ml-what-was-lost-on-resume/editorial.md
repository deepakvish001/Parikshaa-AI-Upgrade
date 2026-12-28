## Problem

**From the gradients and the first weights after a restart, name the part of the trainer's memory that was lost.**

```text
Input                           Output
2                               1 0.40000000
2 1 1 0.1 0.5 0.75 0.00000001   2 2.49999998
2
2
1
1
0.965241
2 1 1 0.1 0.5 0.75 0.00000001
2
2
1
1
0.782758
```

In case 1 the step is 0.4 of the healthy one, which fits a lost m only; in case 2 it is 2.5 times as long, which fits a lost v only.

## Understand The Problem

- The gradients before the stop are known, so m and v at step k can be built without the old weights.
- The counter matters by itself: it decides how much the averages are corrected.
- The log is rounded, so look for the closest story, not for equality.

> **Note:** This is why a good checkpoint holds the whole optimizer. The loss after a bad restart may look like a data problem for days.

## Coming Up With The Solution

### Example 1: one weight, one step before the stop

Rate 0.1, b1 0.5, b2 0.75, gradients 2 and 2. A healthy step 2 is 0.1 long. With m lost, m is 1, corrected 1 / 0.75 = 1.333, and v is corrected to 4. The step is 0.1 · 1.333 / 2 = 0.0667.

**Why this example?** With equal gradients every healthy step is 0.1, so any other length points to a loss.

### Brute force

Play the whole run again for each of the five codes, weight by weight. It works, but repeats the same first k steps five times.

### Optimal

Build m and v once from the first k rows. For each code, blank the lost parts, set the counter to k or to 0, and go on from `w_stop` through the last rows. Keep the largest gap to the log over all rows and weights, and choose the code with the smallest one. The sizes of the first steps give the hop.

## Writing The Solution

Read the input, call `what_was_lost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((k + s) d) and the extra space is O(d).

Common mistake: Judging by the first step's length alone. A lost counter can make it shorter or longer, depending on b1, b2 and k.

**When the possible stories are few, replay each one and let the log choose.**
