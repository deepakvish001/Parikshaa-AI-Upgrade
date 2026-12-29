Write four functions, all named `bill`, for the ways a school stationery counter sells. Each returns rupees as an `int`.

- `bill(int books)`: notebooks at the fixed rate of `12` rupees each.
- `bill(int count, int price)`: `count` things at `price` rupees each.
- `bill(double metres)`: chart paper at `10` rupees a metre. The amount is **rounded up** to a whole rupee.
- `bill(char pack)`: a ready pack. Pack `'A'` costs `50`, `'B'` costs `90` and `'C'` costs `120` rupees.

The program reads each sale, calls `bill` with arguments of the matching types, and prints each amount and then the day's total.
