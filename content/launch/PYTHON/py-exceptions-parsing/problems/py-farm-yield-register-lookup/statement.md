Work out a field's sacks per acre, or say why it cannot be done.

`acres` maps a field name to its size. `sacks` maps a field name to the sacks harvested, or to `None` when the field is not counted yet. Some fields have a nickname, and both dictionaries answer to it: `sacks[name]` works for a nickname, but `name in sacks` and `sacks.get(name)` do **not** see nicknames.

**Write the function `field_yield(name, sacks, acres)`.** **It returns** `sacks[name] // acres[name]` turned into a string. When it cannot, it returns one of these words, checked in this order:

1. `missing`: the name (or nickname) is not in `sacks` or not in `acres`.
2. `pending`: the sacks are `None`.
3. `fallow`: the field has 0 acres.

The program around the function reads the register and prints one line for each query.
