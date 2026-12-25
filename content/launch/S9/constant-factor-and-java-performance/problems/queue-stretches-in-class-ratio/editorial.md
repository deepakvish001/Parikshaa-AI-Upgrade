## Problem

**Count the stretches of the queue whose class counts are in the ratio `p : q : r`.**

```text
Input     Output
5 1 1 1   2
SAGAS
```

With one of each class wanted, the first three people and the last three people work. The whole line has 2 S, 2 A and only 1 G, so it does not.

## Understand The Problem

- `queue` is read from front to back.
- Any positive size of the group is fine, as long as the ratio holds.
- Two stretches at different places are counted twice.

> **Note:** The size of a fair stretch is not fixed, so one sliding window is not enough.

## Coming Up With The Solution

### Example 1: a group of double size

Take the quota 1 : 1 : 1 and the line SAGGSA. SAG is fair, GSA is fair, and the whole line, with two of each, is fair too. That makes 3.

**Why this example?** The third stretch has `t = 2`, which a window of length 3 would miss.

### Brute force

Try all starts and ends with running counts. For 100000 people that is about 5 billion stretches.

### Optimal

Let `S`, `A`, `G` be the counts of a stretch. It is fair exactly when `q·S = p·A` and `r·S = p·G`: then `S` is above 0 and the other two follow. Each count is a difference of prefix counts. So the values `x = q·S − p·A` and `y = r·S − p·G` of the prefixes must be equal at both ends. Walk the string, pack `(x, y)` into one long, add the number of earlier prefixes with the same key, then record this one. Since `y` stays within 10^7 in size, `x · 4·10^7 + y` never collides.

## Writing The Solution

Read the input, call `quotaStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:queue-stretches-in-class-ratio-run]]

The time complexity is O(n) on average and the extra space is O(n).

Common mistake: a small packing factor. Then different states share a key and extra stretches are counted.

**A ratio of three counts is two equations, so keep two differences.**
