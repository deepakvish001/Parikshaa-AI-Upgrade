A canteen knows `n` items, numbered `1` to `n`: doughs, chutneys, fillings and finished dishes. Making item `i` takes `t_i` minutes of work.

There are `m` needs. A need `a b` means: item `a` can be started only after item `b` is ready. No item needs itself, directly or through other items.

`k` items are **already ready** from the morning. A ready item takes no time, and nothing has to be made just for it.

Today the canteen must serve item `s`. Make only the items that are really required for it.

**Find two numbers:** the minutes needed if **one cook** makes the items one after another, and the minutes needed if there are **enough cooks** to start every item as soon as its needs are ready.

Write the function `cookTime(times, needs, ready, s)` (in Python and C: `cook_time`) that returns both.
