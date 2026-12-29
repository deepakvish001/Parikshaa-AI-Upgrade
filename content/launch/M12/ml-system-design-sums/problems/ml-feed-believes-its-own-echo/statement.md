Cards at the top of a feed get more clicks just for being on top. Estimate that position bias, correct the card scores, and build tomorrow's feed of `P` places.

**Model:** click chance = (look of the **place**) × (liking of the **card**). Place 1 has look 1.

**Write `next_feed(up, down, m, card, place, click, cap)`.** Cards are numbered 0 to `m - 1`.

- **Swap test.** `up[k-1]` and `down[k-1]` are the clicks at places $k$ and $k+1$ when the same cards were shown equally often in both. Add **1 to both**; their ratio is how much less place $k+1$ is looked at than place $k$. This gives the look $\theta_k$ of every place.
- **Log.** Row $i$: `card[i]` was shown at `place[i]` (from 1), and `click[i]` is 1 or 0.
- `plain` score: a card's clicks / times shown.
- `fair` score: the same, but each click counts $\min(\text{cap}, 1/\theta_{\text{place}})$ instead of 1.
- A card **never shown** gets the plain average of the scores of the shown cards (separately for `plain` and `fair`).
- Then round every score to 9 decimals and use those.

For each kind of score, the feed is the `P` highest cards, best first; ties: smaller card number. A feed's **worth** is the sum over places of $\theta_k$ times the `fair` score of the card there.

**Return `(looks, plain_feed, fair_feed, plain_worth, fair_worth)`**: the `P` looks, the two card lists and their worths.
