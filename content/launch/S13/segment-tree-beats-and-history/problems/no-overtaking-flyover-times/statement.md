A convoy of `n` trucks drives through Pune. Truck `1` is in front, then truck `2`, and so on up to truck `n`. Each truck has a **time**: the second at which it is expected at the depot.

At first, truck `1` has the time `d_1`, and every truck `i > 1` has the time of truck `i - 1` plus `d_i`. Each `d_i` is one digit from `0` to `9`.

There are `q` events, one after another:

- `1 l r`: the trucks `l` to `r` cross a flyover where overtaking is not allowed. A truck cannot be earlier than any truck of this group ahead of it. So the time of each truck `i` from `l` to `r` becomes the **largest of the present times of the trucks `l, l + 1, ..., i`**. Truck `l` keeps its time, and trucks outside `l..r` do not matter.
- `2 l r v`: a police check delays the trucks `l` to `r`. Each of their times grows by `v`.
- `3 l r`: a question.

After a check, a truck may well have a later time than the trucks behind it. The numbers of the trucks never change.

**For each question, find the sum of the present times of the trucks `l` to `r`.**

Write the function `exitTimes(gaps, events)` (in Python and C: `exit_times`) that returns the answers in the order of the questions.
