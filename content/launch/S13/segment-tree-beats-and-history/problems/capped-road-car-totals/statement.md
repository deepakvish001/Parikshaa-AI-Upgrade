Ring Road in Indore has `n` stretches in a row. At minute `0`, `f_i` cars pass over stretch `i` every minute. This number is the **flow** of the stretch.

The road is made of `k` localities with `g` stretches each, one after another, so `n = k · g`. At minute `0` all stretches of one locality have the same flow. The code around your function already builds the full list.

Then `q` events happen. Each has its minute `t`, and the minutes never go down from one event to the next. A change made at minute `t` works from that moment on.

- `1 t l r x`: police **cap** the stretches from `l` to `r`. Every flow above `x` drops to `x`. The other flows stay as they are.
- `2 t l r v`: a side road closes, and the flow of every stretch from `l` to `r` grows by `v`. A cap is not a lasting rule: the flow may now go above an earlier cap.
- `3 t l r`: for each stretch from `l` to `r`, take the number of cars that passed over it from minute `0` to minute `t`. The mayor wants the sum of these numbers.

**Answer every event of type 3.** A stretch with flow `f` for `d` minutes is passed by exactly `f · d` cars.

Write the function `carTotals(n, flow, events)` (in Python and C: `car_totals`) that returns the answers in order.
