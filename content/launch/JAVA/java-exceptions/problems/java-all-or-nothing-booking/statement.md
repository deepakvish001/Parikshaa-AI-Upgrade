Write `book` and `place` so a sweet shop packs a **whole order or nothing**. There are `n` trays numbered from `1`; an order has lines `(tray, qty)`, handled in order. The first failed check stops the order:
1. tray not from `1` to `n`: throw `NoTrayException(tray)`.
2. `qty` `0` or less: throw `BadQtyException(qty)`.
3. `qty` more than the pieces now on the tray: throw `SoldOutException(tray, missing)`, `missing` = `qty` minus those pieces.

A passing line takes its pieces at once. When an order stops, all pieces it took go back.

- Checked `OrderException extends Exception`, with the three exceptions above as subclasses.
- `static int book(int[] stock, int[][] order, int[] back) throws OrderException`: return the total packed. `stock[tray]` is a tray's count. On failure, restore `stock` in a `finally` block and add the number of pieces put back to `back[0]`.
- `static String place(int[] stock, int[][] order)`: call `book` and return one line (see Output). Handle `NoTrayException` and `BadQtyException` in **one** `catch`.

`main` is written.
