**For every type `3` event, find the sum over stretches `l` to `r` of cars that passed from minute `0` to minute `t`.** A road has `n` stretches. `f_i` cars per minute pass stretch `i` at first; this is its **flow**.

The road has `k` localities of `g` stretches each, so `n = k · g`. At first all stretches of a locality have the same flow; the surrounding code builds the full list.

There are `q` events, minutes never decreasing:

- `1 t l r x`: **cap**: every flow above `x` from `l` to `r` drops to `x`.
- `2 t l r v`: every flow from `l` to `r` grows by `v`, possibly above an earlier cap.
- `3 t l r`: the question.

A change works from minute `t` on. Flow `f` for `d` minutes passes exactly `f · d` cars.

Write `carTotals(n, flow, events)` (in Python and C: `car_totals`) that returns the answers in order.
