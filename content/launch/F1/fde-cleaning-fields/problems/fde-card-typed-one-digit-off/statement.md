Decide whether a typed card number is known, new, a typing slip to repair, or a case to ask about.

A chain of medicine shops types patients' card numbers by hand. Some shops also gave out cards that are not in the main list. Such a card must **not** be turned into somebody else's: two patients would share one medicine history.

A card has seven digits and a check mark. Multiply the digits by 2, 3, 4, 5, 6, 7 and 8 from left to right, add the products, and take the remainder after dividing by 11; 10 is written `X`. So `3104586` gives 6 + 3 + 0 + 20 + 30 + 56 + 48 = 163, the remainder is 9, and the card is `31045869`.

**Write `check_card(typed, known)`.** `known` is the main list; all its check marks are right.

1. Drop spaces and hyphens, and take a small `x` for `X`. If the rest is not seven digits and then a digit or `X`: `ask`.
2. If the check mark is right: `known` when the card is in the list, else `new`.
3. If it is wrong, look in the list for cards that differ from the typed one in **exactly one place**, or by **two neighbours** that changed places. Exactly one such card: `typo`.
4. Otherwise: `ask`.

**Return a dict with `status` (one of these words) and `card`:** the typed card for `known` and `new`, the card from the list for `typo`, `None` for `ask`. A card is its eight signs without spaces and hyphens.
