The model behind a hotel's helper often sends `"nights": "2"`, a text, where the booking tool wants the number 2. Asking the model again costs a second each time, so a colleague put Python's own conversions in front of the tool. Then a guest who asked for `2.9` nights was billed for 2, and `"false"` for breakfast became a yes.

**Write `repair_arguments(types, args)`.** `types` is a dict from a field to `"integer"`, `"string"` or `"boolean"`, and every field of `args` is in it. Put a value right only when there is no doubt what it means. A value that already has the right type stays as it is. The only repairs are:

- to `integer`: a text of the digits `0` to `9`, with at most one `-` in front and any spaces around it (`" 2 "`, `"-1"`, `"07"`), and a decimal number that is whole (`3.0`);
- to `string`: an integer, written with its digits (`204` becomes `"204"`);
- to `boolean`: the texts `true` and `false`, in any capital letters, with any spaces around them.

Everything else is refused: `"2.0"`, `"1,000"`, `"1_000"`, `"two"`, `None`, `1` for a boolean, a boolean for an integer or a string.

Return `{"args": ..., "changed": [...], "refused": [...]}`: the good and the repaired fields with their values, the names of the repaired fields, and the names of the refused ones. A refused field is not in `"args"`. The lists may have any order.
