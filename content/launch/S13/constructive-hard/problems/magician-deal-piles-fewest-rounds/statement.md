A magician has a deck of `n` cards with the numbers `1` to `n`, and a table with `p` spots in a row.

In one **round** he deals the whole deck, one card at a time, always the top card of the deck. He puts each card on a spot of his choice, **on top** of the cards that already lie there. Then he gathers the piles without turning them: the pile of spot `1` goes on top, the pile of spot `2` under it, and so on, with the pile of spot `p` at the bottom. A spot may stay empty.

He wants the deck to read `1, 2, ..., n` from top to bottom.

**Print a plan with the fewest rounds.** It names, for each round, the spot of every card in the order in which the cards are dealt.

Write the function `dealPlan(n, p, deck)` (in Python and C: `deal_plan`) that returns the rounds.
