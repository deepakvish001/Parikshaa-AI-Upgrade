A hospital desk opens a patient file with whatever it knows: only the name, the name and age, or all three of name, age and ward.

**Write the class `Patient`** with three constructors. A shorter one fills in a value and hands over with `this(...)`:

- `Patient(String name, int age, String ward)`: stores the values. An age below `0` or above `120` is stored as `0`. Then it prints `full`.
- `Patient(String name, int age)`: calls the three-value one with ward `general`, then prints `two`.
- `Patient(String name)`: calls the two-value one with age `-1`, then prints `one`.

Also write `public String toString()`, which returns `name age ward` with single spaces.

`main` is written for you. It makes one patient a line and then prints it, so the lines the constructors print come first.
