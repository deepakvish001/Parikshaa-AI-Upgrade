A cricket academy stores each player as an object. Some of its properties are **computed**: `total` and `best` are getters over the list `innings`, and `label` is a getter with a setter. The coach copies a profile to try out changes, and the copy must be a player of its own.

**Write the function `cloneProfile(value)`.** It returns a deep copy of a plain object or array:
- no object or array inside the copy is shared with the original;
- a property made with `get` or `set` stays a getter or setter in the copy, and it works on the copy;
- the keys keep their order.

The program around the function is written for you. It builds the first player, copies players, changes them and prints them.
