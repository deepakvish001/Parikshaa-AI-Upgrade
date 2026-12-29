Check whether a new version's gain on a test set is real or luck, by drawing whole customers at random many times.

Version 2 of a food delivery's complaint sorter has more test messages right than the old one. Lalita, who pays for it, asks if it would also win with other customers. One angry customer wrote 40 of the messages, nearly all alike. Those are one proof, not 40.

**Write `by_luck(messages, rounds, sure, draw)`.** A message is `{"customer": "C-7", "old_ok": false, "new_ok": true}`.

- The **gain** of a customer is the number of their messages the new version has right, minus the number the old one has right.
- `c` is the number of customers. Their order is the order in which each first appears in `messages`.
- `draw(c)` returns a whole number from 0 to `c - 1`: the place of a customer in that order.

Run `rounds` rounds, one after the other. In each round:

1. Draw `c` customers, one after the other. The same customer may come several times, and then counts each time.
2. Add up the gains of all that were drawn.
3. The round is **won** if this sum is above 0.

Call `draw` exactly once for each customer you draw, because the numbers come from a fixed seed and your result must match.

**Return `{"gain": ..., "won": ..., "real": ...}`:**

- `gain`: the gain over all messages as they are;
- `won`: the number of rounds won;
- `real`: `true` if **at least** `sure` percent of the rounds were won, else `false`.
