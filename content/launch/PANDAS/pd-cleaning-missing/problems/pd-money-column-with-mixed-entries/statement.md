**Write the function `total_amount(col)`.** `col` is a Series of dtype `object`: its number cells are Python `int`s and its text cells are `str`s, such as `Rs450`, `1,200`, `Rs2,000` or `lost`. Return two whole numbers: the total of the readable amounts, and the number of unreadable cells. If nothing is readable the total is `0`.

A cell is **readable** if it is a number (such as `500`), or text that becomes digits only after you take away every comma and one `Rs` at the very start. Anything else is **unreadable**: `12x`, `Rs-5`, `4.5`, `450Rs`, `Rs`.
