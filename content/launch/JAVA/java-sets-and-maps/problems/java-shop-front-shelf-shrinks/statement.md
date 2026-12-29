Write the class `Shelf(int room)`, holding a limited number of items. An item is *used* when placed, placed again or looked at; when there is no room, the item used longest ago leaves.

- `String place(String item, int price)`: put the item with this price, or change its price. If the shelf now holds more than `room` items, the oldest-used leaves; return its name, or `null`.
- `int use(String item)`: the price of an item on the shelf (counts as a use), or `-1`.
- `List<String> resize(int room)`: set a new room. While too many items, the oldest-used leaves; return their names in leaving order.
- `int count()`: items on the shelf.

The program makes two shelves.
