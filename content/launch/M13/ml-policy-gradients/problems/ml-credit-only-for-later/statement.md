In our board game Turtle Race a computer player learns from whole games. `b` games are kept in tables with one row a game and `T` columns, one a move. Game $i$ has only `lengths[i]` moves. The cells after its last move belong to no move: they hold whatever the recorder had there, and it can be any number.

A move gets credit for its own points and for what came **later in the same game**, never for what came before. A coin that comes one move later counts `gamma` times as much. With $L_i$ moves in game $i$, counted from 0:

$$G_{i,t} = \sum_{u=t}^{L_i - 1} \gamma^{u-t} \cdot r_{i,u}$$

The loss is the mean over **all real moves of all games together**, where $\ell_{i,t}$ is the log of the chance the player gave to the move it made:

$$\text{loss} = -\frac{1}{\sum_i L_i} \sum_i \sum_{t=0}^{L_i - 1} G_{i,t} \cdot \ell_{i,t}$$

**What people saw.** Diya played one game and saved it alone; its credits agreed with her sum on paper. Then the very same game was saved again in a batch with a longer game. Now its credits were different, though not one of its moves had changed. In a batch of games of equal length, all was well again.

**Find the bug and repair `race_loss(rewards, logp, lengths, gamma)`.** Return the loss and a 1-D array with the credit of the first move of every game, $G_{i,0}$. Do not change the inputs. The starter holds the broken program: it runs, but it does not follow the plan.
