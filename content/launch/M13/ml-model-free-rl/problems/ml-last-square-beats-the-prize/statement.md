Meera's Ludo helper learns from a log of practice rounds. It keeps a score table `Q` of shape `(S, A)`: how good is it to move token `a` when the leader stands on square `s`? The table starts at zero. The whole log is read `passes` times, always from the first row to the last, and each row changes one score **at once**, so later rows see it.

**The program in the starter is broken.** In Meera's test the only prize is 10 points, for reaching home. Yet the square just before home gets a score of more than 10, and the more often she reads the log, the higher it climbs. No score can be worth more than all the points that still come.

A log row is `(s, a, r, z, flag)`: on square `s` token `a` was moved, it gave `r` points (negative when a token was cut), and `z` is the square written down next.

- `flag = 0`: the round goes on, and the leader stands on `z`.
- `flag = 1`: a token reached home and the round is **over**. The recorder has already set up the next round, so `z` is the first square of that new round.
- `flag = 2`: the bell rang and practice **stopped in the middle** of the round. The leader stands on `z`, and the round could have gone on from there.

The score should mean: the points of this move, plus $\gamma$ times the points that could still be won **in the same round** with the best moves. One row moves the score a part $\alpha$ of the way to that number, worked out with the table as it is. Every square from 0 to `S - 1` is an ordinary square; home has no number.

**Repair `scores_from_log(log, S, A, passes, alpha, gamma)`.** `log` is an integer array of shape `(n, 5)`. Return the table.
