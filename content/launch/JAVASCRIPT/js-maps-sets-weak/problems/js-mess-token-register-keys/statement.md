A mess counts plates against a **key**. A key is either a number (a roll number) or a text (a name written by hand). The text `7` and the number `7` are two different keys. A text can be **any** word, also `constructor`, `toString` or `__proto__`.

**Write the function `makeRegister()`.** It returns an object with three methods:
- `add(key)` adds one plate for `key` and returns how many plates that key has now;
- `count(key)` returns the plates of `key`, `0` if it was never added;
- `size()` returns how many different keys were added.

The program around your function reads the operations, turns each key into a number or a string, and prints what you return.
