A chain of medicine shops prints item codes with a fixed number of digits, such as `000417`. One shop opened the item list in a spreadsheet and saved it. The spreadsheet took the codes for numbers, so `000417` came back as `417` or even `417.0`, and the billing counter finds nothing.

An intern wrote `fix_code(cell, width)` to repair the list. Most codes are right now. But the shop writes: "`1200.0` turned into `000012`, which is another medicine. And our surgical item `OT-9` turned into `00OT-9`."

**Find the bugs and repair `fix_code`.** This is what it must do:

1. The cell is text or a number. Take it as text, without the spaces at its two ends.
2. If it is digits followed by `.0`, the `.0` came from the spreadsheet: drop it.
3. If only digits are left, put zeros in front until there are `width` digits. A code that has `width` digits or more stays as it is.
4. Every other code, such as `OT-9` or the glove size `GL-7.0`, stays as it is after step 1.
