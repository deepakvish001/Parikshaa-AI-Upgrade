Meera takes the **Pune–Nagpur Express** to college. For `n` days she writes down how late the train was, in minutes. A delay of `0` means the train came on time. A **negative** delay means it came early: `-3` means 3 minutes early.

Her father says: "Compare every day with the **first day**. Did it get better or worse?"

**For every day, print its delay minus the delay of day 1.**

So the answer for day `i` is `a_i - a_1`. A positive answer means the train was later than on day 1. A negative answer means it was better than day 1. The answer for day 1 itself is always `0`.

Write the function `gapFromFirst(a)`. It gets the array `a` of delays and returns a new array of the same size, where box `i` holds `a[i] - a[0]`. The program around it reads the input and prints the array your function returns, on one line with single spaces.

There is always at least 1 day. Answers can be negative, zero or positive.
