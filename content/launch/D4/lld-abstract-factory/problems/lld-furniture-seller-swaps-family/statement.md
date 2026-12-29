**Write the classes `WoodCollection`, `SteelCollection` and `Seller`**, so that a customer can change the whole order from one collection to another while still choosing.

Two interfaces are given:

- `Piece`: `label()` and `price()`.
- `Collection`: `makeChair()`, `makeTable()` and `makeSofa()`. Each call returns a new `Piece`, or nothing (`None`, `null`, `nullptr`) when the collection has no such piece.

Your two collections can make all three pieces:

- `WoodCollection(polish)`: `wood-chair` 900, `wood-table` 2500, `wood-sofa` 7000 rupees, and `polish` rupees more on every piece.
- `SteelCollection(percent)`: `steel-chair` 700, `steel-table` 1800, `steel-sofa` 5200 rupees. The price of each piece is `price * (100 - percent) / 100`, rounded down.

`Seller(collection)` starts with an empty order:

- `want(kind)`, where `kind` is `chair`, `table` or `sofa`, adds that piece from the present collection. It returns true, or false when the kind is another word or the collection has no such piece.
- `changeTo(collection)` makes **every piece of the open order again** in the new collection, once each and in the order in which they were wanted. Later pieces come from it too. It returns true. If one piece is missing in the new collection, it stops there and returns false: the order and the old collection stay as they were.
- `order()` returns a list of the labels, in the order wanted, and `total()` the sum of the prices.
- `close()` ends the open order and returns its total. A new empty order begins, with the same collection. A closed order never changes again. Closing an empty order returns `0` and keeps nothing.
- `closed(k)` returns the list of labels of the `k`-th closed order (from 1), empty when there is none.

The lists belong to the caller: the program adds a word to each list that it gets.

The program also has its own `Collection`, which numbers the pieces it makes. In Python the methods are `make_chair`, `make_table`, `make_sofa` and `change_to`.
