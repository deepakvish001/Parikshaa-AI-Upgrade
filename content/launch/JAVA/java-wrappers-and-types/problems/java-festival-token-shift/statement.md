**Write the method `static char turn(char c, int k)`**, which shifts one character of a token code by `k` steps.

- A small letter moves inside `a` to `z`, a capital letter inside `A` to `Z`, and a digit inside `0` to `9`.
- Each group is a circle: after the last comes the first.
- A negative `k` moves backwards.
- Any other character stays as it is.

The program calls your method on every character of the code and prints the new code.
