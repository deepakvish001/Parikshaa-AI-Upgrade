**Write `accept` in three kinds of goods, the class `Cart`, and the visitors `TaxVisitor`, `WeightVisitor` and `LabelVisitor`**, so that a new question about a cart needs no change in the goods.

Two interfaces are given. `Item` has `accept(visitor)`. `Visitor` has `visitBook(book)`, `visitFruit(fruit)` and `visitLamp(lamp)`. The goods are given too, only their `accept` is missing: it calls the one method of the visitor that fits, once, with the item itself.

- `Cart()` starts empty.
  - `add(item)` puts an item in.
  - `visit(visitor)` hands the visitor to every item, in the order of adding.
- `TaxVisitor()`: `total()` returns the tax in rupees. A book has none. A fruit costs `perKilo * grams / 1000`, rounded down, and its tax is `5` % of that. A lamp pays `18` % of its price. The tax of **each item** is rounded down.
- `WeightVisitor()`: `total()` returns the grams. A book weighs `100` and `3` more for each page. Fruits and lamps know their grams.
- `LabelVisitor()`: `labels()` returns a new list each time, in the order visited: `book:name`, `fruit:name:300g`, `lamp:name:9w`. The caller may change that list.

One visitor may visit many carts, or one cart twice: it goes on adding to what it has. Two visitors never share anything.

The program has a fourth visitor of its own, `CostVisitor`, so `Cart` must take any visitor.

The data of the goods (`name`, `price`, `grams` and so on) are methods in Java and C++, fields in Python and JavaScript. In Python the methods are `visit_book`, `visit_fruit` and `visit_lamp`, and the field is `per_kilo`.
