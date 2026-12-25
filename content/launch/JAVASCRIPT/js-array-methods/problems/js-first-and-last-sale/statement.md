A shop writes one record for every customer question: the item asked for and the quantity sold. A quantity of `0` means the item was out of stock, so that record is **not a sale**.

**Write the function `lookUp(sales, item)`.** `sales` is an array of objects `{ item, qty }`, oldest first. Return an object `{ first, last }`:

- `first` is the oldest sale of `item`: **the object from `sales` itself**, not a copy. If there is no sale, it is `null`.
- `last` is the index in `sales` (from `0`) of the newest sale of `item`, or `-1` if there is none.

Do not change `sales`: the same array is used for every question.

The program prints, for each question, the position of `first` (from `1`), its `qty`, and `last + 1`. If there is no sale it prints `never`.
