Write the class `Ward` with private fields, where the beds in use must never be fewer than `0` or more than all beds.

- `Ward(int beds)`: a ward with `beds` beds, all empty.
- `boolean admit(int k)`: put `k` patients in beds and return `true`.
- `boolean discharge(int k)`: free `k` beds and return `true`.
- `int used()`: the number of beds in use.

Refuse a request (return `false`, change nothing) if `k` is `0` or negative, if `admit` needs more beds than are empty, or if `discharge` asks for more patients than are there. A group is never split.

`main` is written. It makes two wards, runs the requests and prints the answers.
