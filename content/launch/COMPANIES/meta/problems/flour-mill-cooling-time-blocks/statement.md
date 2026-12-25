Sharma ji's flour mill has `n` booked jobs. Job `i` needs the mill from minute `s` to minute `e`. Jobs may overlap, and they are given in any order.

The mill starts with the earliest job. It stays **on** in one **run** that begins at minute `S` and whose last job so far ends at minute `E`. When it stops at `E`, it must cool for `floor((E - S) / q)` minutes.

A job that starts **at or before** minute `E + floor((E - S) / q)` joins the same run: the mill simply stays on for it, and `E` becomes the larger of `E` and the job's end. The run is then longer, so its cooling time can be longer too. A job that starts later begins a new run.

**Print the number of runs and the total minutes the mill is busy**, where each run counts `E - S` plus its cooling time.

Write the function `millBlocks(n, q, jobs)` (in Python and C: `mill_blocks`).
