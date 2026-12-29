Repair `race_loss(rewards, logp, lengths, gamma)`, a policy-gradient loss over a batch of games. It is broken: a game saved alone gets correct credits, but in a batch with a longer game its credits change, though no move changed. With equal lengths all is well.

`rewards` and `logp` are `(b, T)`: one row per game, one column per move. Game $i$ has only `lengths[i]` moves; cells after them hold any number.

A move gets credit for its own points and for what came **later in the same game**, never before. A coin one move later counts `gamma` times as much. With $L_i$ moves, counted from 0:

$$G_{i,t} = \sum_{u=t}^{L_i - 1} \gamma^{u-t} \cdot r_{i,u}$$

The loss is the mean over **all real moves of all games together**, with $\ell_{i,t}$ the log chance of the move made:

$$\text{loss} = -\frac{1}{\sum_i L_i} \sum_i \sum_{t=0}^{L_i - 1} G_{i,t} \cdot \ell_{i,t}$$

**Return the loss and a 1-D array with the credit of the first move of every game, $G_{i,0}$.** Do not change the inputs.
