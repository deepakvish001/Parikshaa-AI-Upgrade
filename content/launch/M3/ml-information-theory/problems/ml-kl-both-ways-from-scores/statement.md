Two computer players look at the same positions of a board game. In each position there are $k$ moves, and each player gives every move a raw **score**, any real number. Scores $a_1, \dots, a_k$ become **shares** (how often the player would choose each move) by

$$p_i = \frac{\exp(a_i)}{\sum_{j=1}^{k} \exp(a_j)}$$

The first player's scores give $p$, the second player's scores give $q$ in the same way. How far apart are the two players? That depends on who is really playing:

$$\text{first} = \sum_{i=1}^{k} p_i \log \frac{p_i}{q_i} \qquad \text{second} = \sum_{i=1}^{k} q_i \log \frac{q_i}{p_i}$$

The logarithm is natural. With exact numbers every share is above 0, so both gaps are always **finite**. But scores here go up to 100000 in size, and a share may be far too small for a float to hold. Your answers must still be right.

**Write `two_gaps(A, B)`.** `A` and `B` are float arrays of shape `(n, k)`: one row for each position, one column for each move, `A` for the first player and `B` for the second. Return two 1-D arrays of length `n`: `first` and `second` for every row. Do not change the inputs.

The program around your function reads the cases and prints the results.
