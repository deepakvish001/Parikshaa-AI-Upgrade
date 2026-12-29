**Find a setting of two dials that pressing the button does not change, using at most `900` presses.** Each dial shows a whole number from `1` to `n`. You set the left dial to `x` and the right to `y` and press. The box then turns **both** dials, and you read the two new numbers.

The new numbers depend only on `x` and `y`. One promise: **if you turn one or both dials up before pressing, neither new number gets smaller.** It may stay the same.

`(x, y)` is a **resting setting** if the new numbers are again `x` and `y`. The promise guarantees at least one exists. Any one is right.

Write `findResting(n)` (in Python and C: `find_resting`) that returns `x` and `y`. Call `ask(x, y)` from the starter:

- `1 ≤ x, y ≤ n`. It sets the dials, presses once and returns the two new numbers. Every call starts from the setting you give, not the last one.
- After more than `900` calls the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the box's rules. Your function must not read them.
