Give a lost-item class a friendly text form and an exact text form.

**Write the class `LostItem`** with `LostItem(label, room, count)`, attributes of the same names (`room` is where the thing was found), and two special methods:

- `str(item)` gives `label x count (room R)`, written like `water bottle x2 (room 14)`.
- `repr(item)` gives the Python call that would make the item: `LostItem('water bottle', 14, 2)`. The label is written the way `repr` writes a string, so a label with `'` in it gets double quotes: `LostItem("ravi's cap", 3, 1)`.

The program around the class prints single items, prints the whole box as a list, and raises the `count` of an item. Both forms must always show the present values.
