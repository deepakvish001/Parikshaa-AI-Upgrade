## Problem

**Watch a release that grows in steps, and say at which look it is rolled back, finished or still open.**

```text
Input                                      Output
1                                          ROLLBACK 3 2 250 10 3.617790
2 4 3 0.05 0.1
10 50
1000 1000 100 1000
0.02 0.02 0.02 0.02
10 10 60 110 150 190 205 210 222 230 248
```

Step 1 passes at look 2. At 50 percent, five failures in fifty requests push the fresh score over the high line.

## Understand The Problem

- `sent` and `failed` run over the whole release; the score belongs to one step.
- The numbers in `bad` count the new service's own requests, not all requests.
- `base` changes from look to look, so the same failure count can be fine at night and bad at noon.

> **Note:** Checking an ordinary test after every look stops many good releases by luck. These two lines are made for looking every time.

## Coming Up With The Solution

### Example 1: a single step

Take `lift` 2, `base` 0.1. A failure adds log 2 = 0.693. A good request adds log(0.8 / 0.9) = -0.118. Ten requests with two failures give 1.386 - 0.942 = 0.444: slightly more like broken.

**Why this example?** One failure weighs as much as about six good requests, which is easy to feel.

### Brute force

Play each request and move the score. With millions of requests that is too slow.

### Optimal

Inside a look all good requests weigh the same, so a look adds failures times log `lift` plus the good ones times their weight. A sorted search in `bad` gives the failures up to any request number. For one step, running sums give the score after every look at once; the first one past a line ends the step, and the next step starts at the following look with its own share.

## Writing The Solution

Read the input, call `watch_ramp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + s · n + n log f) and the extra space is O(n + f).

Common mistake: Carrying the score into the next step. The good past of a small step would then cover up a fault that shows only under load.

**Good requests are evidence too; add both sides, look by look, step by step.**
