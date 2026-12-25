A bus stand desk has two small functions: `fare(km)` and `seat(row, col)`. The manager wants a line in a log for every call, and the help screen must still show the right name and help text of each function.

**Write the decorator `logged`.** For every call of the decorated function:

- before the call, print `-> name(a, b)`: the function's name and its arguments, joined by a comma and a space,
- after a normal return, print `<- name value`, and return that value,
- if the function raises, print `!! name` and let the same exception go on to the caller.

The decorated function must keep the `__name__` and `__doc__` of the original. Use `functools.wraps`.

The program catches `ValueError` and prints `rejected`. It also prints `__name__` and `__doc__` of a function when asked.
