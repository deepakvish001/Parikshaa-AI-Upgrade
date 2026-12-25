A shop has two front shelves. Each holds a limited number of items. An item is *used* when it is placed, placed again or looked at. When there is no room, the item used longest ago goes back to the godown.

**Write the class `Shelf`** with the constructor `Shelf(int room)`.
- `String place(String item, int price)` puts the item on the shelf with this price, or changes its price. If the shelf now holds more than `room` items, the one used longest ago leaves. Return its name, or `null` if none left.
- `int use(String item)` returns the price of an item on the shelf and counts as a use, or returns `-1`.
- `List<String> resize(int room)` sets a new room. While there are too many items, the one used longest ago leaves. Return the leaving names in the order they left.
- `int count()` returns how many items are on the shelf.

The program makes one `Shelf` for each of the two shelves and reads the commands.
