Play `T` rounds at `k` stalls with Thompson sampling: each round, draw a number from each stall's Beta belief and play the largest.

**Write `play_by_belief(a, b, win, u)`.** `a` and `b` are integer arrays of length `k`: a stall's belief, each at least 1. `a` grows by 1 with a win there, `b` by 1 with a loss. `win` has shape `(T, k)`, `u` is a 1-D float array.

**One round.** Each stall gets a **draw**. Play the stall with the largest draw; tie: the **smallest number** wins. Only the played stall changes its `a` or `b`.

**Making a draw.** A stall with belief $(a, b)$ takes the next $a + b - 1$ numbers of `u`; its draw is the **$a$-th smallest** of them. This follows the curve

$$p(x) \propto x^{a-1} (1 - x)^{b-1}, \quad 0 < x < 1$$

**Using `u`.** Nothing is used twice. In each round stall 1 takes its numbers first, then stall 2, up to stall `k`; the next round goes on from there. `u` has exactly as many numbers as `T` rounds need.

`win[t, i]` is 1 for a prize, 0 for none, if stall `i` is played in round `t`. Other values of that row were not seen and must not change any belief.

**Return** an array with the stall of every round, **counted from 0**, and the final $a / (a + b)$ of every stall. Do not change the inputs.
