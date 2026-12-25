A library keeps one register of fines, one amount for each member name. Looking a name up must **never** add it to the register, but writing a fine for a new name must.

**Write the class `FineRegister`** with these members:
- `int& operator[](const string& name)`: the amount of `name`, which can be changed. A missing name is first added with amount `0`.
- `int operator[](const string& name) const`: the amount of `name`, or `0` if it is missing. It adds nothing.
- `int size() const`: how many names are in the register.

The program around the class reads through a `const FineRegister&` and writes through the register itself.
