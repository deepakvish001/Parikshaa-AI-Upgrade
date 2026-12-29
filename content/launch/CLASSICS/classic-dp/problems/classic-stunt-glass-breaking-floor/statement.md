**Find the smallest number of drops that is always enough to learn the breaking floor `f`, whatever it is, if every floor is chosen in the best way.** You have `k` identical panes of glass and a tower with floors `1` to `n`.

`f` is from `0` to `n`: a pane dropped from a floor **above** `f` breaks, and a pane dropped from floor `f` or lower does not. A broken pane is gone. A pane that survives can be dropped again. You may choose each floor after seeing the earlier results.

Write the function `fewestDrops(k, n)` (in Python and C: `fewest_drops`) that returns that number.
