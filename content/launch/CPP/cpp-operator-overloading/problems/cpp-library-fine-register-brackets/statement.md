Write the class `FineRegister`, one fine amount per member name. Looking a name up must **never** add it, but writing a fine for a new name must.

- `int& operator[](const string& name)`: the amount of `name`, which can be changed. A missing name is first added with amount `0`.
- `int operator[](const string& name) const`: the amount of `name`, or `0` if missing. It adds nothing.
- `int size() const`: how many names are in the register.

The program reads through a `const FineRegister&` and writes through the register itself.
