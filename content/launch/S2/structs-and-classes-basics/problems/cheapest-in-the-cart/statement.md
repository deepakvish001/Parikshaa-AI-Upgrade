You get the `n` items of a shopping cart. Each item is one record with two fields: a **name** and a **price** in rupees, up to `10^9`.

**Print the name and the price of the cheapest item.**

If two or more items share the lowest price, print the one that comes **first** in the cart.

Keep each item as a record: `struct Item` in C++, `static class Item` in Java. Then write one function:

- `cheapestIndex(cart)` takes the list of items and returns the **index** of the cheapest item.

The starter code already reads the input into the list and prints the name and the price of the item at the index you return.
