Write the class template `Duo<A, B>`, a card with two entries of any two types:

- constructor `Duo(A first, B second)`;
- `first()` and `second()` return the two entries;
- `setFirst(x)` and `setSecond(x)` change one entry;
- `flipped()` returns a **new** `Duo<B, A>` with the entries the other way round; the old card does not change.

A copy of a card is its own card: changing the copy must not change the original.

The program keeps three cards: card `1` is `Duo<string, int>`, card `2` is `Duo<int, int>` and card `3` is `Duo<string, string>`.
