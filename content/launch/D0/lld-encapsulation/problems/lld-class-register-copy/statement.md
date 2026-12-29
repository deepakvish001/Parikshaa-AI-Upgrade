**Write the class `ClassRegister`**, which keeps the names of a class in order and cannot be changed from outside, even by someone who edits a list it gave out.

`ClassRegister()` starts empty.

- `add(name)` writes the name at the end and returns `true`. If the name is there already, it returns `false` and changes nothing.
- `remove(name)` strikes the name out and returns `true`. If the name is not there, it returns `false`. Later names move up by one. A name that is added again goes to the end.
- `rollNumber(name)` returns the place of the name now, counted from `1`, or `0` if it is not there.
- `names()` returns a list of the names in the order of the register.

**The list from `names()` belongs to the caller.** The program around your class adds names to it and deletes names from it, so it must be a list that can be edited. Its edits must not change the register, nor what `names()` gives the next time. And a list given out earlier must not change when the register changes.

In Python `rollNumber` is `roll_number`. In Java `names()` returns a `List<String>`, in C++ a `vector<string>`, in JavaScript an array.
