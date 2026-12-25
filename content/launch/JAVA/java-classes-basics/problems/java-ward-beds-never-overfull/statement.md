A hospital has two wards. Each ward has a fixed number of beds. Patients come and leave in groups, and the register must never show fewer than `0` or more than all beds in use.

**Write the class `Ward`** with private fields and these members:

- `Ward(int beds)`: a ward with `beds` beds, all empty.
- `boolean admit(int k)`: puts `k` patients in beds and returns `true`.
- `boolean discharge(int k)`: frees `k` beds and returns `true`.
- `int used()`: the number of beds in use.

A request is refused (return `false`, change nothing) if `k` is `0` or negative, if `admit` needs more beds than are empty, or if `discharge` asks for more patients than are there. A group is never split.

`main` is written for you. It makes both wards, runs the requests and prints the answers.
