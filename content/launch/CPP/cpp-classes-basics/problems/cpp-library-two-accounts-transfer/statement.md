A library gives every member a print card that holds page credits. One card can pass credits to another, but a card never holds more than `500`.

**Write the class `Card`** with:

- `Card(int start)`: a card with `start` credits.
- `bool give(Card& other, int amount)`: moves `amount` credits from this card to `other` and returns `true`.
- `int balance() const`: the credits on this card.

`give` is **refused** (returns `false`, and no card changes) if `amount` is `0` or less, if this card has fewer than `amount`, if `other` would pass `500`, or if `other` is this same card.

The program around the class is written for you. It makes the cards, runs the requests and prints.
