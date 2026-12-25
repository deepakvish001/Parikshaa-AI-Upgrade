A hostel has `n` rooms in a row, numbered `1` to `n`. Each room has a duty card on its door with a number on it. Some rooms are **closed**.

Every Sunday, the card of each open room moves to the **next open room** to the right. The card of the last open room goes to the first open room. All cards move at the same time. A closed room is skipped, and its card never moves.

**Find the card on every door after `k` Sundays.** If there is no open room, nothing moves.

Write the function `cardsAfter(cards, closed, k)` (in Python and C: `cards_after`) that returns the `n` cards in room order. `closed[i]` is `1` for a closed room and `0` for an open one.
