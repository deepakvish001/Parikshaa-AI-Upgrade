A post office clerk typed the money order amounts of one day into one column. Some cells hold a real **number** such as `500`. Others hold **text**, such as `Rs450`, `1,200`, `Rs2,000` or `lost`.

A cell is **readable** if it is a number, or if it is text that becomes digits only after you take away every comma and one `Rs` at the very start. Anything else is **unreadable**: `12x`, `Rs-5`, `4.5`, `450Rs`, `Rs`.

**Write the function `total_amount(col)`.** `col` is a Series of dtype `object`: its number cells are Python `int`s and its text cells are `str`s. Return two whole numbers: the total of the readable amounts, and the number of unreadable cells. If nothing is readable the total is `0`.
