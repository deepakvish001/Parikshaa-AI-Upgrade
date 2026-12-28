A cab app in Kochi learns to guess trip times. A few trips take hours because of a flood, and squared misses let those few rule the training. So the team uses a gentler loss: for a miss $r = p - y$ (guess minus truth) and a limit $\delta > 0$ (delta)

$$H_\delta(r) = \frac{1}{2} r^2 \quad \text{if } |r| \le \delta$$

$$H_\delta(r) = \delta \cdot \left(|r| - \frac{\delta}{2}\right) \quad \text{if } |r| > \delta$$

Small misses are squared, large ones grow along a straight line, and the two parts meet without a jump.

The team wants two numbers for each limit: the **mean loss** over the $n$ trips, and the **slope**, which is the mean over the trips of the derivative of $H_\delta(r)$ with respect to the guess $p$. A positive slope means that lower guesses would make the loss smaller.

The program in the editor is **broken**. The team saw two things:

- when one guess slowly moves away from the truth, the loss suddenly jumps up at $|r| = \delta$;
- when most guesses are far **too low**, the training pushes them lower still.

**Repair `gentle_loss(guess, truth, deltas)`.** `guess` and `truth` are 1-D float arrays of length `n`, `deltas` is a 1-D float array. Return two 1-D arrays as long as `deltas`: the mean losses and the slopes. Do not change the inputs. The broken program already fails sample 1.
