**Print a plan with the fewest rounds that makes the deck read `1, 2, ..., n` from top to bottom.** It names, for each round, the spot of every card in the order in which the cards are dealt.

- There is a deck of `n` cards numbered `1` to `n`, and `p` spots in a row.
- In one **round** you deal the whole deck, one card at a time, always the top card of the deck.
- Each card goes on a spot of your choice, **on top** of the cards already there.
- Then the piles are gathered without turning them: the pile of spot `1` goes on top, the pile of spot `2` under it, and so on, with the pile of spot `p` at the bottom.
- A spot may stay empty.

Write the function `dealPlan(n, p, deck)` (in Python and C: `deal_plan`) that returns the rounds.
