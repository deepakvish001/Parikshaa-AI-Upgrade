Repair `scores_from_log(log, S, A, passes, alpha, gamma)`, Q-learning over a log. It is broken: with one prize of 10 points for reaching home, the square before home scores more than 10, and it climbs with more passes. No score can exceed all the points still to come.

The table `Q` `(S, A)` starts at zero. The whole log is read `passes` times, first row to last; each row changes one score **at once**, so later rows see it.

A row is `(s, a, r, z, flag)`: on square `s` token `a` moved, gave `r` points (negative when a token was cut), and `z` is the next square written down.

- `flag = 0`: the round goes on, leader on `z`.
- `flag = 1`: a token reached home, the round is **over**; `z` is the first square of the new round.
- `flag = 2`: practice **stopped in the middle** of the round; leader on `z`, the round could have gone on.

The score means: this move's points, plus $\gamma$ times the points that could still be won **in the same round** with the best moves. A row moves the score a part $\alpha$ of the way to that number, using the table as it is. Every square 0 to `S - 1` is ordinary; home has no number.

`log` is an integer array `(n, 5)`. **Return the table.**
