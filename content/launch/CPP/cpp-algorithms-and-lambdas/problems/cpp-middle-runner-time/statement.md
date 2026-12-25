`n` runners have finished on the college track. Their times, in milliseconds, are noted in the order of the lane sheet, not in order of speed. A smaller time is faster.

Imagine the times lined up from fastest to slowest, at places `0` to `n - 1`. The **middle place** is `(n - 1) / 2`, rounded down.

The coach wants three numbers:

- `mid`: the time at the middle place,
- `ahead`: the sum of `mid - t` over all places before it,
- `behind`: the sum of `t - mid` over all places after it.

**Write the function `middleReport(time, mid, ahead, behind)`** that fills the three reference parameters. You may reorder `time`. The program around it reads the times and prints the numbers.
