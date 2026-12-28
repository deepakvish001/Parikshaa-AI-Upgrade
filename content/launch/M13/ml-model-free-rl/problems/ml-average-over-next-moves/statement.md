Two cousins play **Rang Milao**, a small card game of their own. There are `R` table situations and `C` cards, both numbered from 0. In each situation only some cards are **allowed**: `allowed[s, c]` is 1 or 0, and every situation has at least one allowed card.

A computer player keeps a score `Q[s, c]` for playing card `c` in situation `s`, all zero at the start. With the scores of this moment its habit $\pi(c \mid s)$, the chance of each card, is:

- The part `eps` is shared equally by **all allowed** cards.
- The part `1 - eps` is shared equally by the **best** cards: the allowed ones whose score is within `1e-9` of the highest allowed score.
- A card that is both gets both shares. A card that is not allowed has the chance 0.

It learns from a log. A row `(s, c, r, z)` says: in situation `s` card `c` was played, it gave `r` points, and the table is now in situation `z`; `z = -1` means the game is over and nothing more comes. The target does not wait for the next card. It takes the average over the player's own habit in `z`, with the table as it is at that moment:

$$\text{target} = r + \gamma \sum_{c'} \pi(c' \mid z) \, Q[z, c']$$

When the game is over, the target is $r$. Then $Q[s, c] \leftarrow Q[s, c] + \alpha \, (\text{target} - Q[s, c])$, and the next row sees the change.

**Write `learn_cards(allowed, log, alpha, gamma, eps)`.** `log` is an integer array of shape `(n, 4)`. Return two arrays of shape `(R, C)`: the scores after the last row, and the habit that belongs to these final scores.
