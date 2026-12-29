**Write the class `Cart`**, a shopping cart whose total and lines never disagree, whatever is added, changed, removed or edited outside.

The class `Line` is given: one line of the cart, with the open fields `name`, `price` (of one piece) and `quantity`. The class is not to be changed.

`Cart()` starts empty. It has at most one line for a name, and a line has from `1` to `20` pieces.

- `add(name, price, quantity)` puts pieces in.
  - A new name gets a new line at the end.
  - A name that is there gets `quantity` more pieces, and **`price` becomes the price of the whole line**, also of the pieces added before.
  - If the line would have more than `20` pieces, the call is refused.
- `change(name, quantity)` sets the pieces of a line; the price stays. `0` takes the line out. An unknown name or a quantity above `20` is refused.
- `remove(name)` takes the line out. An unknown name is refused.
- `total()` returns the sum of `price * quantity` over the lines.
- `lines()` returns a list of `Line` objects, in the order in which the lines were made.

The first three return `true` when done and `false` when refused. **A refused call changes nothing, the price neither.** A name that was taken out and added again gets a new line at the end.

**The program edits what `lines()` gave it**: it sets the `quantity` of a `Line` and it empties the list. The cart must not notice. Nor may an earlier list change when the cart changes.
