A help desk model can give `m` different replies to one question. A reward model has a fixed score for each reply. To send a better reply without any training, the desk asks the model `n` times and sends the reply with the highest reward. If several of the drawn replies share the highest reward, the one **drawn first** is sent.

Each time, reply $i$ comes with the same chance, whatever came before:

$$p_i = \frac{w_i}{\sum_j w_j}$$

Here $w_i$ is `weights[i]`, a whole number that may be 0. Different replies may have equal rewards.

Let $q_i$ be the chance that reply $i$ is the one sent. **Write `best_of(rewards, weights, n, mark)`** and return four things in this order:

1. all the chances $q_i$, an array of `m` numbers;
2. the mean reward of the sent reply, $\sum_i q_i \cdot \text{rewards}_i$;
3. how far the sent replies have moved from the model's own habit, with the natural log:

$$\text{KL} = \sum_{i:\ q_i > 0} q_i \log \frac{q_i}{p_i}$$

4. the smallest number of draws (1 or more) for which the mean reward is **at least** `mark`, or `0` if no number of draws gets there. This does not depend on `n`.

All of these are exact values: work them out on paper first, no random draws are needed. Do not change the inputs.
