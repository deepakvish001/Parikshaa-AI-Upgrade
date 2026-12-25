A sweet shop has `n` trays, numbered from `1`. Tray `i` holds some pieces. An order has several lines, each `(tray, qty)`. The shop packs the **whole order or nothing**.

The lines are handled one by one, in the given order. A line is checked like this, and the first failed check stops the order:

1. The tray number is not from `1` to `n`: throw `NoTrayException(tray)`.
2. `qty` is `0` or less: throw `BadQtyException(qty)`.
3. `qty` is more than the pieces now on the tray: throw `SoldOutException(tray, missing)`, where `missing` is `qty` minus those pieces.

A line that passes takes its pieces off the tray at once, so a later line sees the smaller number. When an order stops, all pieces it took go back.

**Write these:**

- a checked exception `OrderException extends Exception`, and the three exceptions above as its subclasses;
- `static int book(int[] stock, int[][] order, int[] back) throws OrderException`: returns the total pieces packed. `stock[tray]` is the count of a tray. If the order fails, restore `stock` in a `finally` block and add the number of pieces put back to `back[0]`;
- `static String place(int[] stock, int[][] order)`: calls `book` and returns one line of text (see Output). Handle `NoTrayException` and `BadQtyException` in **one** `catch`.

`main` is written for you.
