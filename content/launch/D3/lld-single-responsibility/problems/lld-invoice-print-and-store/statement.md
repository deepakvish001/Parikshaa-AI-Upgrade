**Split one busy class into `Invoice`, `PaperPrinter` and `InvoiceStore`**, so that each has one job.

In the starter, `Invoice` counts, writes the text and stores it, all by itself. Now the shop wants a second text, a short SMS, and a store for each kind of text. Move the jobs apart. You may delete old methods that nobody calls any more.

`Item` (with `name`, `price`, `quantity`) and the interface `Printer` are given. `Printer` has one method, `text(invoice)`.

- `Invoice(number)` starts without items.
  - `addItem(name, price, quantity)` adds an item at the end.
  - `number()` returns its number, `items()` the list of its items in the order of adding.
  - `total()` returns the sum of `price × quantity`.
- `PaperPrinter()` is a `Printer`. Its text looks like `bill 7: tea 2x10, bun 1x15 = 35`: for each item the name, the quantity, `x` and the price. Without items it is `bill 7: empty = 0`.
- `InvoiceStore(printer)` keeps texts made by **the printer it was given**.
  - `save(invoice)` keeps the text as it is now. Items added later do not change it. Saving the same number again replaces the old text.
  - `find(number)` returns the kept text, or `none`.

The program has a printer of its own, `SmsPrinter`, and uses two stores at once: one for paper, one for SMS. What is in one store is not in the other.

In Python the method is `add_item`.
