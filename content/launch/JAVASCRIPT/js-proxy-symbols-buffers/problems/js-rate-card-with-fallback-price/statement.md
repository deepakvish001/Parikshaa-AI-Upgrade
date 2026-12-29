**Write `withFallback(card, fallback)`.** It returns a view of `card`, a rate card that inherits from another card through its prototype:

- reading a name that the card has, its own or inherited, gives that value, even if it is `0` or `undefined`;
- reading a name that `name in card` does not find returns `fallback(name)`, called once for that read.

A fallback price is **not stored**: the card stays as it was. Writes, deletes and `in` on the view behave as on the card itself.
