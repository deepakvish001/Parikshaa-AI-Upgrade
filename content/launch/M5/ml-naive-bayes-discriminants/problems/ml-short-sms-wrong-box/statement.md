Repair a multinomial Naive Bayes that sorts SMS into boxes. `counts[i][j]` says how often word `j` is in message `i`, and `box[i]` is its box. For a new message with word counts $x_j$, box $k$ gets

$$\text{score}(k) = \log \frac{n_k}{n} + \sum_{j} x_j \log p_{kj}$$

Here $n_k$ is the number of learnt messages in box $k$, $n$ all learnt messages, and $p_{kj}$ the chance that a word drawn from box $k$ is word `j`. `alpha` is a small extra count given to **every word of the list**, seen or not, so that no chance is 0. `log` is natural.

The program runs without an error, but:

- many messages go to a box that holds only a few words, even when their words are more common in another box;
- for one box, the chances $p_{kj}$ of all the words add up to **more than 1**.

**Find and repair the fault in `sort_messages(counts, box, K, alpha, new)`.** `counts` has shape `(n, V)`, `new` shape `(m, V)`, both whole numbers. **Return two 1-D arrays** of length `m`: the box with the highest score, and that score. Scores within `1e-9` of the highest are tied: take the **smallest** box number.

The word list is the `V` columns, even if a word is in no learnt message. Every box has at least one learnt message.
