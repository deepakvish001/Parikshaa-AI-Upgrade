A post office branch has its own rate card. The card inherits, through its prototype, the card of the head office.

**Write `withFallback(card, fallback)`.** It returns a view of `card`:

- reading a name that the card has, its own or inherited, gives that value, even if it is `0` or `undefined`;
- reading a name that `name in card` does not find returns `fallback(name)`, called once for that read.

A fallback price is **not stored**: the card stays as it was. Writes, deletes and `in` on the view behave as on the card itself.
