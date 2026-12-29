Write `operator+` and `operator-` for `struct Money { long long paise; };`, the type a shop keeps its till in.

Each takes two `const Money&` and returns a new `Money`: `a + b` holds the paise of both, and `a - b` holds the paise of `a` with those of `b` taken away. The till may go below zero.

The program is written. It starts the till at zero, uses `till + m` or `till - m` for every entry (a sale or a return), and prints the till after each one.
