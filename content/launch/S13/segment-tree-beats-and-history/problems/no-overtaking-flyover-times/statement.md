**For each question, find the sum of the present times of trucks `l` to `r`.** `n` trucks drive in order, truck `1` in front. Truck `1` has time `d_1`, and every truck `i > 1` has the time of truck `i - 1` plus `d_i`; each `d_i` is one digit `0` to `9`.

There are `q` events:

- `1 l r`: no overtaking: the time of each truck `i` from `l` to `r` becomes the **largest present time of trucks `l, l + 1, ..., i`**. Trucks outside `l..r` do not matter.
- `2 l r v`: each time from `l` to `r` grows by `v`.
- `3 l r`: a question.

After a delay a truck may have a later time than those behind it. Truck numbers never change.

Write `exitTimes(gaps, events)` (in Python and C: `exit_times`) that returns the answers in order.
