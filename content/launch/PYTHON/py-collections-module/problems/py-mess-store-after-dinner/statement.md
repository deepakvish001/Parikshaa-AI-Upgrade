Work out what stays in a store and what ran short, after the items asked for at dinner are taken.

**Write the function `after_dinner(store, asked)`.** Both are lists of words, one word for each piece: `egg egg banana` means two eggs and one banana. **Return two `Counter` objects** `(left, short)`:
- `left`: for each item, how many pieces stay in the store after dinner;
- `short`: for each item, how many pieces were asked for but were not there.

An item with nothing left (or nothing short) must **not** be in that `Counter`.

The program around the function reads the lists, and prints both results with the items in alphabetical order. It also prints how many pieces were in the store and were asked for, counted after your function ran, so do not change the two lists.
