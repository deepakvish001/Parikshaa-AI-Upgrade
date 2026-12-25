The hostel mess puts its monthly bill on the notice board. The warden wants every column to stand in a straight line.

**Write the function `print_row(int room, const char *name, int amount)`.** It prints one line with three columns, each closed by the bar `|`:

1. the room number, **4 characters wide, filled with zeros** on the left (room `42` shows as `0042`);
2. the name, **10 characters wide, pushed to the left**, with spaces after it;
3. the amount, **7 characters wide, pushed to the right**, **always with its sign**: `+` for zero and above, `-` below zero.

A line looks like `|0042|Asha      |   +250|`. The program reads the rows and calls your function once for each.
