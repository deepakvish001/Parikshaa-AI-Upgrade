A metro line in Kanpur has `n` stations. Each has a queue at its security gate. Before the first minute, `a_i` people wait at station `i`.

The day has `m` minutes, one after another. Minute `j` is given by `l_j`, `r_j` and `v_j`, and it changes the queue of every station from `l_j` to `r_j`:

- If `v_j > 0`, then `v_j` people join each of these queues.
- If `v_j < 0`, the gates let up to `|v_j|` people of each queue go in. A queue with fewer people becomes empty. It never falls below `0`.
- If `v_j = 0`, nothing changes.

The queues of all other stations stay as they are in that minute.

The manager asks `k` questions. **For a question `p s e`, count the minutes `j` with `s ≤ j ≤ e` after which the queue of station `p` is empty.** A minute that does not touch station `p` also counts if the queue is empty after it. All questions are about the same day, and each day begins with the `a_i` people, also when `s > 1`.

Write the function `emptyMinutes(people, minutes, questions)` (in Python and C: `empty_minutes`) that returns the answers in the order of the questions.
