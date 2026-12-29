**Write the function `cloneProfile(value)`.** It returns a deep copy of a plain object or array, such as a player's profile:
- no object or array inside the copy is shared with the original;
- a property made with `get` or `set` stays a getter or setter in the copy, and it works on the copy;
- the keys keep their order.

Some properties of a player are **computed**: `total` and `best` are getters over the list `innings`, and `label` is a getter with a setter.

The program around the function is written for you. It builds the first player, copies players, changes them and prints them.
