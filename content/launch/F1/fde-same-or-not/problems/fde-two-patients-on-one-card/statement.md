**Write the class `Cards`**: it merges patient cards and can undo any merge later, with nothing lost.

An opticians' chain joined two sisters into one card. Months later the merge must be undone, but there are new visits, a new phone number and more merges.

A card has a number, the fields `name`, `phone` and `power` (text or `None`), and visits. A merge puts one card **into** another. A card that is not inside another is **living**. The living card **of a number** is that card itself, or the living card it is inside of, at any depth.

- `add(number, fields)`: a new card; `fields` is a dict with the three fields.
- `visit(number, note)`: a new visit. It belongs to the card with exactly this number, even if that card is inside another.
- `set(number, field, value)`: writes the value on the **living** card of this number. It stays there, whatever is undone later.
- `merge(keep, gone)`: puts the living card of `gone` into the living card of `keep`. **Returns** the number of the merge: 1, 2, 3, … If both have the same living card, it does nothing, returns `None` and uses no merge number.
- `show(number)`: **returns** the living card as a dict with `number`, the three fields and `visits`.
  - A field is the card's own value. If that is `None`, look at the cards put **directly** into it, in the order of the merges, each by this same rule, and take the first value that is not `None`.
  - `visits` holds the notes of the card and of all cards inside it, at any depth, in the order they were written.
- `undo(merge)`: takes the card of this merge out again. It is living again and keeps every card inside it. All else stays as it is. **Returns** the notes written **since this merge** under the number of the card it had been put into: somebody must ask whose they are. If there was no such merge, or it is undone already, it returns `None`.
