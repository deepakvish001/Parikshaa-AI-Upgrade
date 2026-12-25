A library keeps a row of cards, each with a number. The librarian walks the row **once**, from the first card to the last, and tidies it:

- A `0` card is thrown away.
- A `-1` card is a ditto card: it gets the number of the card that now stands just before it. If no card stands before it, it is thrown away.
- A card with a number above `cap` is too full: it keeps `cap`, and a new card with the rest is placed right after it. The new card is looked at next, so it may be split again.
- Any other card stays.

**Write the method `tidy(cards, cap)`.** It must change the `LinkedList` given to it. The program around it is written for you and prints the number of cards, then the cards.
