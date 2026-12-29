Write `tidy(cards, cap)`, which changes the given `LinkedList` of numbered cards in **one** walk from first to last.

- A `0` card is thrown away.
- A `-1` card (ditto) gets the number of the card that now stands just before it; if none stands before it, it is thrown away.
- A card above `cap` keeps `cap`, and a new card with the rest goes right after it. The new card is looked at next, so it may be split again.
- Any other card stays.

The program is written; it prints the number of cards, then the cards.
