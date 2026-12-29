Write a decorator that logs every call and keeps each function's name and help text.

**Write the decorator `logged`.** For every call of the decorated function:

- before the call, print `-> name(a, b)`: the function's name and its arguments, joined by a comma and a space,
- after a normal return, print `<- name value`, and return that value,
- if the function raises, print `!! name` and let the same exception go on to the caller.

The decorated function must keep the `__name__` and `__doc__` of the original. Use `functools.wraps`.

The program uses it on `fare(km)` and `seat(row, col)`. It catches `ValueError` and prints `rejected`. It also prints `__name__` and `__doc__` of a function when asked.
