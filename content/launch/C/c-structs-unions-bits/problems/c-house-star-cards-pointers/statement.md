Each child of a class has a card with `stars` and `points`. Every 100 points turn into one star at once, so after any change a card has fewer than 100 points.

**The type is `typedef struct { int stars; int points; } Card;`. Write three functions:**

- `void award(Card *c, int p)` adds `p` points **to the card** that `c` points to.
- `Card preview(Card c, int p)` returns how the card would look after `p` points. The real card stays as it was.
- `int give_star(Card *from, Card *to)` moves one star from one card to the other and returns 1. If `from` has no star, it changes nothing and returns 0. Both pointers may point to the same card; then the card does not change, and the answer is still 1 if it has a star.

The program reads the cards, calls your functions for every request and prints the results.
