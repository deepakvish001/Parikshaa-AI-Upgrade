## Problem

**Find the percentiles of all requests of all servers together from tables of counts, and repair the program that gets them wrong.**

```text
Input          Output
1              10 400 400
2 4 3
10 20 50 400
90 8 2 0
0 0 0 10
50 95 99
```

Of 110 requests the last 10 took 400 ms, so places 105 and 109 both show 400.

## Understand The Problem

- A count says how many requests took exactly that time.
- The rank is rounded up and counted from 1.
- The answer is a time that some request really took.

> **Note:** Teams look at P95 and P99 because the mean hides slow answers. A user who sends a hundred requests a day meets the P99 about once a day.

## Coming Up With The Solution

### Example 1: a new small server

Times 10 and 80. Server A has counts 30 and 0, server B has 5 and 5. For p = 90, A alone says 10 and B alone says 80, so the starter prints 45. Together there are 35 fast and 5 slow requests: rank 36 of 40 is the first slow one, so the answer is 80.

**Why this example?** It shows an answer nobody waited for.

### Brute force

Write out every request, sort and pick. With counts up to a billion there is no room for that list.

### Optimal

Requests of all servers with the same time belong together, so add the rows of counts. The running sum tells how many requests took at most each time. The answer for a rank is the first value whose running sum reaches it: `np.searchsorted` with `side="left"` finds it. The rank is `(p * N + 99) // 100`, all in whole numbers.

## Writing The Solution

Read the input, call `slow_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · m + q log m) and the extra space is O(m).

Common mistake: Repairing the mean with weights. It looks better, but it still mixes answers and gives times that do not exist.

**Add counts, never percentiles.**
