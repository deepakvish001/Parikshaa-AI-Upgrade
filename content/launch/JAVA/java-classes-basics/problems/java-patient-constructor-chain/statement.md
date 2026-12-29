Write the class `Patient` with three constructors; a shorter one fills in a value and hands over with `this(...)`.

- `Patient(String name, int age, String ward)`: store the values. An age below `0` or above `120` is stored as `0`. Then print `full`.
- `Patient(String name, int age)`: call the three-value one with ward `general`, then print `two`.
- `Patient(String name)`: call the two-value one with age `-1`, then print `one`.

Also write `public String toString()`, which returns `name age ward` with single spaces.

`main` is written. It makes one patient a line and then prints it, so the constructors' lines come first.
