**Write the classes `Deck`, `Table`, `Pips`, `BestSuit` and `WithPairs`**: cards go from a deck to hands, and any rule can score a hand.

Given are the class `Card` with its fields `rank` (1 to 13) and `suit` (`c`, `d`, `h` or `s`), and the interface `Scoring` with one method, `score(cards)`: the points of a list of cards.

- `Deck(cards)`: an already shuffled list, top card first.
  - `draw()` takes off and returns the top card, or null (Python `None`) when the deck is empty.
  - `putUnder(card)` puts it at the bottom.
  - `left()` returns the number of cards.
- `Table(names, deck)`: all hands start empty.
  - `deal(count)` gives every player `count` cards, **one card at a time**, round after round in the order of `names`, and returns true. If the deck has too few for all, it deals nothing and returns false.
  - `swap(name, place)`: the card at `place` of the hand, counted from 1, goes under the deck, and the card that was on top of the deck comes to the **end** of the hand. Returns true. If there is no such place or the deck is empty, nothing changes and it returns false.
  - `hand(name)` returns the cards in the order in which they came.
  - `score(name, scoring)` returns the hand's points under this rule.
  - `best(scoring)` returns the names of all players with the most points, in the order of `names`.

Three rules, `0` for an empty hand in the first two:

- `Pips(limit)`: a card counts its rank, but 11, 12 and 13 count 10. If the sum is greater than `limit`, the score is `0`.
- `BestSuit()`: the greatest sum of ranks within one suit.
- `WithPairs(inner, bonus)`: the score of the rule `inner`, and `bonus` more for each rank that is there two or more times.

The program has a rule of its own, and `inner` may be any rule. **Whoever gets a list from your classes, or gave them one, may sort or empty it**; no deck, hand or score may change by that. In Python: `put_under`.
