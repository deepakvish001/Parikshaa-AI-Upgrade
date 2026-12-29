Build a push and pop plan for `n` logs whose total lifting effort is **exactly** `k`.

There is one pile, empty at the start. Each step is one of:

- `L`: lift the next log and put it on **top** of the pile. The effort of this lift is the number of logs in the pile **after** it.
- `U`: take the top log off the pile and drag it away. It costs nothing and needs a pile that is not empty.

In the end all `n` logs have been lifted and dragged away, so the plan is a string of `2n` letters.

**Return such a plan. If there are several, take the one first in dictionary order (`L` comes before `U`). If there is none, the answer is `-1`.**

Write the function `planPile(n, k)` (in Python and C: `plan_pile`) that returns the plan, or `-1`.
