**Write the function `middleReport(time, mid, ahead, behind)`** that fills the three reference parameters. `time` holds `n` runners' times in milliseconds, in no order (smaller is faster). You may reorder `time`.

Imagine the times lined up from fastest to slowest, at places `0` to `n - 1`. The **middle place** is `(n - 1) / 2`, rounded down.

- `mid`: the time at the middle place,
- `ahead`: the sum of `mid - t` over all places before it,
- `behind`: the sum of `t - mid` over all places after it.

**Write the function `middleReport(time, mid, ahead, behind)`** that fills the three reference parameters. You may reorder `time`. The program around it reads the times and prints the numbers.
