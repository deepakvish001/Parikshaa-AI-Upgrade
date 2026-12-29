Write `void printTicket(const string& name, int seat, double fare)`, which prints one line of three columns with `|` between them:

- `name`: at least `10` characters wide, at the **left**, empty places filled with `.`
- `seat`: at least `4` characters wide, at the **right**, empty places filled with `0`
- `fare`: always `2` digits after the decimal point, at least `9` characters wide, at the **right**, empty places filled with `*`

A value longer than its column is printed in full. The line ends with a newline. `main` calls your function for each ticket and then prints `tickets` and their number.
