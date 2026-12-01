Two days before Diwali, Neha fills her online shopping cart with things for the house. Each item in the cart is a **name** and a **price** in rupees. Some items cost a few rupees; a big appliance can cost a lot, up to `10^9`.

The app has a "cheapest first" badge, and Neha wants to check it.

You get the `n` items of the cart. Each item is one record with two fields: a name and a price.

**Print the name and the price of the cheapest item.**

If two or more items share the lowest price, print the one that comes **first** in the cart.

Keep each item as a record: `struct Item` in C++, `static class Item` in Java. Then write one function:

- `cheapestIndex(cart)` takes the list of items and returns the **index** of the cheapest item.

The starter code already reads the input into the list and prints the name and the price of the item at the index you return.
