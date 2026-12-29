**For each question `p s e`, count the minutes `j`, `s ≤ j ≤ e`, after which the queue of station `p` is empty.** There are `n` stations; before minute 1, `a_i` people wait at station `i`.

Minute `j` of `m`, given by `l_j`, `r_j`, `v_j`, changes stations `l_j` to `r_j` only:

- `v_j > 0`: `v_j` people join each queue;
- `v_j < 0`: up to `|v_j|` people leave each queue, never below `0`;
- `v_j = 0`: nothing.

The plan has `w` minutes and runs `d` times, so `m = w · d` and for `j > w` minute `j` equals minute `j - w`. Queues carry on.

Untouched minutes count too if the queue is empty. All questions are about the same day, which starts with `a_i` even when `s > 1`.

Each line `p s e` of `c` is asked at `h` stations, at `p`, then `p+1`, up to `p+h-1`, so `k = c · h`; the surrounding code builds the lists.

Write `emptyMinutes(people, minutes, questions)` (in Python and C: `empty_minutes`) that returns the answers in order.
