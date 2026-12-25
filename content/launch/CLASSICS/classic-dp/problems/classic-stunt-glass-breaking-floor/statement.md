A film unit has `k` identical panes of stunt glass and a tower with floors `1` to `n`. There is one unknown breaking floor `f` from `0` to `n`: a pane dropped from a floor **above** `f` breaks, and a pane dropped from floor `f` or lower does not. A broken pane is gone. A pane that survives can be dropped again.

The director wants to know `f` for sure. **What is the smallest number of drops that is always enough, whatever `f` is, if you choose every floor in the best way?** You may choose each floor after seeing the earlier results.

Write the function `fewestDrops(k, n)` (in Python and C: `fewest_drops`) that returns that number.
