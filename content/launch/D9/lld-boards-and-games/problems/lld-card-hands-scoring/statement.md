**Write the classes `Deck`, `Table`, `Pips`, `BestSuit` and `WithPairs`**: cards are dealt from a deck to hands, and the same hands can be scored by any rule.

Given are the class `Card` with its fields `rank` (1 to 13) and `suit` (`c`, `d`, `h` or `s`), and the interface `Scoring` with one method, `score(cards)`: the points of a list of cards.

- `Deck(cards)`: the first card of the list is on top. The deck is already shuffled.
  - `draw()` takes the top card off and returns it, or null (Python `None`) when the deck is empty.
  - `putUnder(card)` puts a card at the bottom.
  - `left()` returns how many cards the deck has.
- `Table(names, deck)`: every player starts with an empty hand.
  - `deal(count)` gives every player `count` cards, **one card at a time**, round after round in the order of `names`. If the deck has too few for all, it deals nothing and returns false, otherwise true.
  - `swap(name, place)`: the player gives away the card at `place` of the hand, counted from 1. First the top card of the deck comes to the **end** of the hand, then the old card goes under the deck. Returns true. If the hand has no such place or the deck is empty, nothing changes and it returns false.
  - `hand(name)` returns the cards of the hand, in the order in which they came.
  - `score(name, scoring)` returns the points of the hand under this rule.
  - `best(scoring)` returns the names of all players with the most points, in the order of `names`.

Three rules of scoring:

- `Pips(limit)`: a card counts its rank, but 11, 12 and 13 count 10. If the sum is greater than `limit`, the score is `0`.
- `BestSuit()`: add up the ranks of each suit; the greatest of the four sums is the score.
- `WithPairs(inner, bonus)`: the score of the rule `inner`, and `bonus` more for each rank that the hand holds two or more times.

The program has a scoring rule of its own, and `inner` may be any rule. **Whoever gets a list of cards from your classes, or gave one to them, may sort or empty that list later**; no deck, no hand and no score may change by it. An empty hand has the score `0` in `Pips` and `BestSuit`. In Python the name is `put_under`.
