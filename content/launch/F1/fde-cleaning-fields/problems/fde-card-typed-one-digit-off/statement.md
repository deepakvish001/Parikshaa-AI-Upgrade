A chain of medicine shops gave its patients cards. A card has seven digits and a check mark. At the counter the number is typed by hand, and the sales sheets of eleven shops are full of slips. The chain also knows that some shops gave out cards that never reached the main list. A slip should be repaired. A new card must **not** be turned into somebody else's: the two would share one medicine history.

The check mark is made like this: multiply the seven digits by 2, 3, 4, 5, 6, 7 and 8 from left to right, add the products, and take the remainder after dividing by 11. The remainder 10 is written `X`. So `3104586` gives 6 + 3 + 0 + 20 + 30 + 56 + 48 = 163, the remainder is 9, and the card is `31045869`.

**Write `check_card(typed, known)`.** `known` is the main list of cards; all of them have the right check mark. Return a dict with `status` and `card`:

1. Drop spaces and hyphens, and take a small `x` for `X`. If the rest is not seven digits and then a digit or `X`, the status is `ask`.
2. If the check mark is right, the card is as it was typed. The status is `known` when it is in the list and `new` when it is not.
3. If the check mark is wrong, look in the list for the cards that differ from the typed one in **exactly one place**, or that come out when **two neighbours** change places. If there is exactly one such card, the status is `typo` and `card` is that card.
4. Otherwise the status is `ask`.

`card` is the eight signs without spaces and hyphens, and `None` when the status is `ask`.
