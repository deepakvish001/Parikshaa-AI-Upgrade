**Find two rows of `n = 2^k` cards so that for every gap `d` exactly half of the pairs at that gap have the same colour.** This is possible for every allowed input. If there are several answers, print any one of them.

- Each card is red (`R`) or blue (`B`). The places in a row are numbered `1` to `n`.
- For a gap `d` with `1 ≤ d ≤ n - 1`, take all pairs of cards that lie in the same row exactly `d` places apart, in both rows together. That is `2 · (n - d)` pairs.
- `k + 1` cards of the **first** row are already fixed: the card at place `1` and the cards at the places `2^(i-1) + 1` for `i = 1, 2, ..., k`. So these are the places `1, 2, 3, 5, 9, 17, ...`.
- The second row is free.

Write the function `cardRows(k, fixed)` (in Python and C: `card_rows`) that returns the two rows.
