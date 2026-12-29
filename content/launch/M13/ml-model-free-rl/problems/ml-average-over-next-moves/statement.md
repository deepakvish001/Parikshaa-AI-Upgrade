Learn card scores from a log with Expected SARSA, where only some cards are allowed in each situation.

**Write `learn_cards(allowed, log, alpha, gamma, eps)`.** `allowed[s, c]` is 1 or 0 (`R` situations and `C` cards, numbered from 0, both); every situation has at least one allowed card. `log` is an integer array `(n, 4)`. A row `(s, c, r, z)` means: in situation `s` card `c` was played, gave `r` points, and the table is now in `z`; `z = -1` means the game is over.

The scores `Q[s, c]` start at zero. With present scores, the habit $\pi(c \mid s)$ is:

- the part `eps` shared equally by **all allowed** cards;
- the part `1 - eps` shared equally by the **best** cards: allowed ones within `1e-9` of the highest allowed score;
- a card in both gets both; a card not allowed has chance 0.

For each row, with the table as it is then:

$$\text{target} = r + \gamma \sum_{c'} \pi(c' \mid z) \, Q[z, c']$$

When the game is over, the target is $r$. Then $Q[s, c] \leftarrow Q[s, c] + \alpha \, (\text{target} - Q[s, c])$; later rows see the change.

**Return two arrays `(R, C)`**: the final scores, and the habit that belongs to them.
