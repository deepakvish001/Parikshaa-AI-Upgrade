A shop keeps its till in a type of its own: `struct Money { long long paise; };`. A sale puts money into the till, a return takes money out. The till may go below zero when the shopkeeper pays from his own pocket.

**Write `operator+` and `operator-` for `Money`.** Each takes two `const Money&` and returns a new `Money`: `a + b` holds the paise of both, `a - b` holds the paise of `a` with those of `b` taken away.

The program around them is written for you. It starts the till at zero, uses `till + m` or `till - m` for every entry, and prints the till after each one.
