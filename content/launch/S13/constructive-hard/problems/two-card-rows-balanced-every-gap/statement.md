A magician in Jaipur lays two rows of `n = 2^k` cards on the table. Each card shows a red (`R`) or a blue (`B`) back. The places in a row are numbered `1` to `n`.

A spectator names a gap `d` with `1 ≤ d ≤ n - 1`. The magician then looks at all pairs of cards that lie in the same row exactly `d` places apart, in both rows together. That is `2 · (n - d)` pairs. The trick works if exactly half of these pairs have two cards of the same colour. It must work for **every** gap `d`.

To make it harder, the audience has already fixed `k + 1` cards of the **first** row: the card at place `1` and the cards at the places `2^(i-1) + 1` for `i = 1, 2, ..., k`. So these are the places `1, 2, 3, 5, 9, 17, ...`. The second row is free.

**Find both rows.** This is possible for every choice of the audience. If there are several answers, print any one of them.

Write the function `cardRows(k, fixed)` (in Python and C: `card_rows`) that returns the two rows.
