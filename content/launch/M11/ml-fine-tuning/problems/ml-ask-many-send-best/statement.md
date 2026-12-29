Work out exactly what **best-of-n** sampling sends: a model is asked `n` times and the reply with the highest reward is sent. If several drawn replies share the highest reward, the one **drawn first** is sent.

There are `m` possible replies. Each time, reply $i$ comes with the same chance, whatever came before:

$$p_i = \frac{w_i}{\sum_j w_j}$$

Here $w_i$ is `weights[i]`, a whole number that may be 0. Different replies may have equal rewards.

Let $q_i$ be the chance that reply $i$ is the one sent. **Write `best_of(rewards, weights, n, mark)`** and return four things in this order:

1. all the chances $q_i$, an array of `m` numbers;
2. the mean reward of the sent reply, $\sum_i q_i \cdot \text{rewards}_i$;
3. how far the sent replies have moved from the model's own habit, with the natural log:

$$\text{KL} = \sum_{i:\ q_i > 0} q_i \log \frac{q_i}{p_i}$$

4. the smallest number of draws (1 or more) for which the mean reward is **at least** `mark`, or `0` if no number of draws gets there. This does not depend on `n`.

All of these are exact values: work them out on paper first, no random draws are needed. Do not change the inputs.
