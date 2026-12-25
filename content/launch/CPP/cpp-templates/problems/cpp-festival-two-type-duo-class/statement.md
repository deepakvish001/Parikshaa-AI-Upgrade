Every stall at a Diwali fair has a card with two entries on it. The two entries can be of any two types: a name and a number of lamps, two numbers, or two words.

**Write the class template `Duo<A, B>`** with:
- a constructor `Duo(A first, B second)`
- `first()` and `second()`, which return the two entries
- `setFirst(x)` and `setSecond(x)`, which change one entry
- `flipped()`, which returns a **new** `Duo<B, A>` with the entries the other way round; the old card does not change

A copy of a card is a card of its own: changing the copy must not change the original.

The program around the class is written for you. It keeps three cards: card `1` is `Duo<string, int>`, card `2` is `Duo<int, int>` and card `3` is `Duo<string, string>`.
