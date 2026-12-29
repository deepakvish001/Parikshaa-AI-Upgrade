On 300 test messages version 2 of the complaint sorter has 11 more right than the old one. Lalita, who pays for it at a food delivery in Pune, asks the good question: "Would it also win with other customers, or were we lucky?" You look closer: one angry customer wrote 40 of the messages, nearly all alike. Those are not 40 proofs. They are one.

A way to find out: make a new test set out of the old one, many times, by drawing **whole customers** at random, and count how often version 2 wins.

**Write `by_luck(messages, rounds, sure, draw)`.** A message is `{"customer": "C-7", "old_ok": false, "new_ok": true}`. The **gain** of a customer is the number of their messages that the new version has right, minus the number that the old one has right. Let `c` be the number of customers, in the order in which each first appears in `messages`.

- One round: draw `c` customers, one after the other. `draw(c)` returns a whole number from 0 to `c - 1`, the place of the customer in that order. The same customer may be drawn several times, and then counts each time. Add up the gains of all that were drawn.
- The round is **won** if this sum is above 0.
- Do this `rounds` times, one round after the other. Call `draw` exactly once for each customer you draw, because the numbers come from a fixed seed and your result must be the one that others get too.

Return `{"gain": ..., "won": ..., "real": ...}`: the gain over all messages as they are, the number of rounds won, and `true` if **at least** `sure` percent of the rounds were won.
