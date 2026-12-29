Remove and split boxes in a medicine shelf kept as a dictionary `stock`: box name to number of tablets.

**Write two functions. Both must change `stock` itself.**

- `remove_low(stock, limit)` removes every box with **fewer than** `limit` tablets and returns the sorted list of the removed names.
- `split_big(stock, size)` looks at the boxes that are on the shelf **when the call begins**, with the counts they have then. Each one with more than `size` tablets gives its extra tablets (count minus `size`) to the box named `name + "+"`. That box is made if it is missing. Tablets that arrive during the call are not split again in the same call.

The program around your functions keeps using the same dictionary after each call.
