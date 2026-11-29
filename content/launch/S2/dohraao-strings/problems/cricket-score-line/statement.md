The scorer at a gully cricket tournament in Indore writes every ball of an innings on one line, as short **tokens** separated by single spaces:

- `0`, `1`, `2`, `3`, `4`, `5` or `6`: a **legal ball** and the runs scored off it;
- `W`: a **wicket**. It is a legal ball and scores no runs;
- `wd`: a **wide**. It gives 1 run and is **not** a legal ball (it is bowled again);
- `nb`: a **no-ball**. It gives 1 run and is **not** a legal ball;
- `nb` followed by one digit from 1 to 6, like `nb4`: a no-ball that the batter hit for that many runs. It gives **1 + that many** runs (so `nb4` gives 5) and is not a legal ball.

An **over** is 6 legal balls. The overs are written as `O.B`: `O` complete overs and `B` legal balls of the over being bowled, so 23 legal balls are `3.5` and 24 legal balls are `4.0`.

When the **10th wicket** falls, the side is **all out**: the innings ends at once, and every token after that wicket is ignored. The 10th wicket itself counts as a legal ball.

**Print the score as `runs/wickets`, then one space, then the overs as `O.B`.**

The input is one whole line. It does not start or end with a space.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
