A cab app's home feed shows offer cards one below the other, in `P` places. Tomorrow's order comes from today's clicks. But riders look at the top far more than at the bottom, so a card that was put on top gets clicks because it was on top, and stays there.

The team believes this: the chance of a click is (how often riders look at that **place**) times (how much they like that **card**). Place 1 has look 1 by definition.

**The swap test.** For each pair of neighbouring places $k$ and $k+1$ the same cards were shown equally often in both. `up[k-1]` is their number of clicks at place $k$ and `down[k-1]` the number at place $k+1$. Estimate how much less place $k+1$ is looked at than place $k$ as the ratio of these two counts, after adding **1 to both**. This gives the look $\theta_k$ of every place.

**The log.** Row $i$ says that `card[i]` was shown at `place[i]` (from 1), and `click[i]` is 1 or 0.

Give every card two scores:

- `plain`: its clicks divided by the times it was shown.
- `fair`: the same, but each click counts $\min(\text{cap}, 1/\theta_{\text{place}})$ instead of 1. A click from a place few riders look at says more, but never more than `cap`.

A card that was **never shown** gets the plain average of the scores of all the cards that were shown (once with `plain`, once with `fair`). Then round every score to 9 decimals and use the rounded scores from here on.

For each kind of score, tomorrow's feed is the `P` cards with the highest scores, best first; equal scores go by the smaller card number. The **worth** of a feed is the number of clicks to expect from one full view, if the `fair` scores are true: the sum over places of $\theta_k$ times the `fair` score of the card there.

**Write `next_feed(up, down, m, card, place, click, cap)`**, where `m` is the number of cards, numbered from 0. Return `(looks, plain_feed, fair_feed, plain_worth, fair_worth)`: the `P` looks, the two lists of cards and their worths.
