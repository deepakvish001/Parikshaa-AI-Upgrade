A toy maker in Channapatna has built a wooden box with two dials. Each dial shows a whole number from `1` to `n`. You set the left dial to `x` and the right dial to `y` and press the button. Then the box turns **both** dials by itself, and you read the two new numbers.

The new numbers depend only on `x` and `y`. The maker promises one thing: **if you turn one dial or both dials up before you press, neither new number gets smaller.** It may stay the same.

A setting `(x, y)` is a **resting setting** if the button changes nothing: the new numbers are again `x` and `y`.

**Find a resting setting with at most `900` presses.** The promise makes sure that at least one exists. If there are several, any of them is right.

Write the function `findResting(n)` (in Python and C: `find_resting`) that returns `x` and `y`. Inside it call `ask(x, y)`, which is in the starter:

- `1 ≤ x, y ≤ n`. It sets the dials, presses once and returns the two new numbers. Every call starts from the setting you give, not from the last one.
- If you call it more than `900` times, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds the rules inside the box. Your function must not read them.
