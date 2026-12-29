**Write the class `Order`**, so that an order can be copied and the copy goes its own way.

The class `Line` is given. It is a simple object with three open fields: `item`, `price` and `quantity`.

`Order()` starts with no lines. Its lines stand in the order in which their items came.

- `addItem(item, price, quantity)`: adds a line at the end. If the order already has a line for this item, `quantity` is added to that line, and **its old price stays**.
- `setQuantity(item, quantity)`: sets the quantity of that line and returns true. Quantity `0` takes the line out. Without such a line it returns false.
- `total()`: the sum of `price` × `quantity` over all lines.
- `lines()`: returns a list of `Line` objects. The list and the lines in it are **for the caller to keep**: whatever the caller does with them, the order does not change.
- `copy()`: returns a new `Order` with the same lines in the same order. From then on nothing done to one of them shows in the other, in both directions.

The program holds several orders at once. It also has a rude helper that takes `lines()`, writes `0` over every quantity and empties the list.

In Python the methods are `add_item` and `set_quantity`.
