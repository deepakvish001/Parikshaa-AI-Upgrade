Choose which nights to work for the largest total pay, with rest rules after each run. A trip is offered on each of `n` nights, and night `i` pays `a[i]` rupees. You may take or refuse each.

A **run** is a group of worked nights with no free night inside it.

- A run may be **1 or 2 nights** long, never more.
- After a run of 1 night, at least **1** night must be free.
- After a run of 2 nights, at least **2** nights must be free.

Nothing is owed before the first night, and no rest is needed after the last one.

**Find the largest total pay without breaking the rule.**

Write the function `bestPay(a)` (in Python and C: `best_pay`) that returns this total.
