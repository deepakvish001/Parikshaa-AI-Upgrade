A shop keeps at most `k` different items on a shelf. The shelf is a line from the **front** (leaves first) to the **back** (safest).

**Write the class `Shelf`.** `Shelf(k)` makes an empty shelf.
- `sold(item)`: if the item is on the shelf, it moves to the back. If not, it is added at the back; if the shelf now holds more than `k` items, the front one is removed.
- `complaint(item)`: if the item is on the shelf, it moves to the front. If not, nothing happens.
- `items()`: returns the list of items from front to back.

The code that reads the input and calls your class is written for you.
