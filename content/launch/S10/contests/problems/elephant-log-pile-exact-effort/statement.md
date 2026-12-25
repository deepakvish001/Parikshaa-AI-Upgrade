At the forest camp an elephant moves logs. There are `n` logs, and one pile which is empty at the start.

The elephant does one of two things at a time:

- `L`: lift the next log and put it on **top** of the pile. The effort of this lift is the number of logs in the pile **after** it.
- `U`: take the top log off the pile and drag it away. This costs no effort. It is possible only if the pile is not empty.

In the end all `n` logs have been lifted and all of them have been dragged away, so the plan is a string of `2n` letters.

The camp's scouts want the total effort of all lifts to be **exactly** `k`.

**Find such a plan. If there are several, take the one that comes first in dictionary order (`L` comes before `U`). If there is none, the answer is `-1`.**

Write the function `planPile(n, k)` (in Python and C: `plan_pile`) that returns the plan, or `-1`.
