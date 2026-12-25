A school office prints ID cards. Card numbers start at `501` and **a number is never used twice**, even after a card is cancelled.

**Write the class `IdCard`.**

- `new IdCard(name)` sets the fields `name` and `id` (the next free number).
- `cancel()` cancels this card and returns `true`. If it is already cancelled, it returns `false`.
- `IdCard.made` is a static field or getter: how many cards were ever made.
- `IdCard.active` is a static field or getter: how many cards are not cancelled.
- `IdCard.find(id)` is a static method: it returns the card with that number if it exists and is not cancelled, otherwise `null`.

The program around the class is written for you.
