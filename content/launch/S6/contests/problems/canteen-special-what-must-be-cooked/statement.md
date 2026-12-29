**Find two numbers for serving item `s`:** the minutes needed if **one cook** makes the items one after another, and the minutes needed with **enough cooks** to start every item as soon as its needs are ready.

- There are `n` items, numbered `1` to `n`. Making item `i` takes `t_i` minutes.
- There are `m` needs. A need `a b` means item `a` can be started only after item `b` is ready. No item needs itself, directly or through others.
- `k` items are **already ready**. A ready item takes no time, and nothing has to be made just for it.
- Make only the items really required for `s`.

Write `cookTime(times, needs, ready, s)` (in Python and C: `cook_time`) that returns both.
