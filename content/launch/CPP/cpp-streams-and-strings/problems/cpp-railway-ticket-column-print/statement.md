A small station counter prints one row for every ticket, and the clerk wants the columns to line up.

**Write the function `void printTicket(const string& name, int seat, double fare)`.** It prints one line made of three columns with `|` between them:

- `name`: at least `10` characters wide, placed at the **left**, empty places filled with `.`
- `seat`: at least `4` characters wide, placed at the **right**, empty places filled with `0`
- `fare`: always `2` digits after the decimal point, at least `9` characters wide, placed at the **right**, empty places filled with `*`

A value longer than its column is printed in full. The line ends with a newline. `main` reads the tickets, calls your function for each and then prints `tickets` and their number.
