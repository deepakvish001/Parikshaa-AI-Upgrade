On sports day the school shows race times on a small board. The board has little room, so long names are **cut**, and every time is shown with **two digits after the point**.

**Write the function `print_runner(const char *name, int cut, double seconds)`.** It prints one line in the form `[name][time]`:

- the name: only its **first `cut` letters** (the whole name if it is shorter), in a column **8 characters wide, pushed to the left**;
- the time: rounded to **2 digits after the point**, in a column **7 characters wide, pushed to the right**. A time that needs more than 7 characters is printed in full.

For `Harshita`, `cut` 4 and `12.5` the line is `[Hars    ][  12.50]`. The program reads the input and calls your function for every runner.
