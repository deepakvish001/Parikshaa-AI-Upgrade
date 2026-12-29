There are `s` shelves numbered 1 to `s`, all empty at the start. Process `q` queries and **answer every `take` and `count` in order, one per line.**

- `add i x`: book `x` (a barcode up to `10^12`) is put at the **end** of shelf `i`. Prints nothing.
- `take i`: the last book of shelf `i` is removed. **Print its barcode.** If the shelf is empty, print `EMPTY`; nothing changes.
- `count i`: **print how many books** shelf `i` has now.

A shelf can stay empty all the time, and the same barcode can appear on different shelves.

The starter gives only the skeleton: you write the reading, solving and printing.
