Write the record `Sale(String item, int qty, int price)` and the class `Till`, so that a wrong sale line **never exists** as an object.

In a compact constructor, check in this order and throw `IllegalArgumentException` with exactly this message at the first failure:
1. `bad item` if `item` has a character that is not a letter;
2. `bad qty` if `qty` is not from `1` to `100`;
3. `bad price` if `price` is not from `1` to `100000`.

Then store the item **in lowercase**, so `Bat` and `bat` are the same item. `Sale` also has `int amount()` (quantity times price) and `Sale withQty(int q)`, a new sale with another quantity, checked the same way.

`Till.add(Sale s)` records a sale. `long total()` is the sum of all amounts added. `int distinct()` is the number of different sales added: equal item, quantity and price count once.
