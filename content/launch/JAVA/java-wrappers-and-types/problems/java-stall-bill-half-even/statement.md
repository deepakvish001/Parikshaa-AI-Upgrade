A grand festival mess sells plates. A plate costs `price` rupees, written with exactly two digits after the point. `qty` plates were sold, a number that can have 30 digits. The bill is shared by `people` sponsors.

**Write the method `static String bill(String price, String qty, int people)`.** It returns three values separated by single spaces:
- `total` = `price * qty`, exact
- `share` = `total / people`, rounded to 2 places. A value exactly half way goes to the neighbour whose last digit is even (`HALF_EVEN`)
- `left` = `total - share * people`, which may be negative

Each value is written with exactly two digits after the point, without exponent form.
