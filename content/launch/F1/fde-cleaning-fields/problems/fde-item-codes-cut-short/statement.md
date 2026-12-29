**Find the bugs and repair `fix_code(cell, width)`,** which gives an item code back its lost zeros.

A chain of medicine shops prints item codes with a fixed number of digits. A spreadsheet took them for numbers, so `000417` came back as `417` or `417.0`. The function mends most codes, but the shop writes: "`1200.0` turned into `000012`, which is another medicine. And `OT-9` turned into `00OT-9`."

What it must do:

1. The cell is text or a number. Take it as text, without the spaces at its two ends.
2. If it is digits followed by `.0`, drop the `.0`.
3. If only digits are left, put zeros in front until there are `width` digits. A code with `width` digits or more stays as it is.
4. Every other code, such as `OT-9` or `GL-7.0`, stays as it is after step 1.

**Return the code as text.**
