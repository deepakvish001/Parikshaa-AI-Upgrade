The school office keeps a box of lost things. Each thing has a `label`, the number of the `room` where it was found and a `count`. The office wants a friendly line for the notice board and an exact line for its own register.

**Write the class `LostItem`** with `LostItem(label, room, count)`, attributes of the same names, and two special methods:

- `str(item)` gives `label x count (room R)`, written like `water bottle x2 (room 14)`.
- `repr(item)` gives the Python call that would make the item: `LostItem('water bottle', 14, 2)`. The label is written the way `repr` writes a string, so a label with `'` in it gets double quotes: `LostItem("ravi's cap", 3, 1)`.

The program around the class prints single items, prints the whole box as a list, and raises the `count` of an item. Both forms must always show the present values.
