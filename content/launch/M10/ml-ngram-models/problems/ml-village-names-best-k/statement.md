A map office has a list of village names and wants a model that knows which letter follows which. A new name may hold a letter pair that the list never had, and a plain share would call that name impossible. So a small number $k$ is added to every count. How big should $k$ be? Names kept aside will tell.

Names use the letters `a` to `z`. Each name is read with a start mark before it and an end mark after it: `rao` gives the pairs (start, r), (r, a), (a, o), (o, end). After any letter or the start mark, **27** things can come next: 26 letters and the end mark.

Let $C_{ab}$ be the number of pairs in the `train` names where $b$ comes right after $a$, and $T_a$ the sum of $C_{ab}$ over all $b$. For a given $k$ the model says

$$p(b \mid a) = \frac{C_{ab} + k}{T_a + 27 k}$$

and $p = 0$ if the bottom is 0. The score of $k$ is its perplexity on the `dev` names: with $p_1, \dots, p_M$ the probabilities of all $M$ pairs of all `dev` names,

$$\text{score}(k) = \exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$$

If one of these $p_i$ is 0, the score is infinity.

**Write `best_k(train, dev, ks)`.** `train` and `dev` are lists of strings, `ks` is a 1-D float array. Return the best $k$ and a 1-D array with the score of every `ks[i]`, in the given order. The best $k$ has the lowest score. Scores that are at most $10^{-9}$ times the lowest score above it count as equal to it: among those, and also when all scores are infinity, return the **smallest** $k$.

`train` may be empty; `dev` has at least one name. The program around your function reads the cases and prints the results.
