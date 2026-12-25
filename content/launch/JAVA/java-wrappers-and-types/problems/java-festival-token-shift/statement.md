The festival desk hides every token code by turning its characters by `k` steps.

**Write the method `static char turn(char c, int k)`.** A small letter moves `k` steps inside `a` to `z`, a capital letter inside `A` to `Z`, and a digit inside `0` to `9`. Each group is a circle: after the last comes the first. A negative `k` moves backwards. Any other character stays as it is.

The program calls your method on every character of the code and prints the new code.
