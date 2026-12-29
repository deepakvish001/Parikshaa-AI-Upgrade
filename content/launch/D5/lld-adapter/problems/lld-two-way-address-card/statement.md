**Write the class `TwoWayAddress`**, which lets an old office and a new office work on the same address card.

Two interfaces are given, and your class has both:

- `OldAddress`: `line1()`, `line2()` and `setLines(line1, line2)`. The first line is `house,street`. The second is `TOWN-pin`, the town in capital letters.
- `NewAddress`: `house()`, `street()`, `town()` (small letters), `pin()` (a whole number) and `change(field, value)`.

So `12-b,lake-road` and `NEW-DELHI-110001` mean house `12-b`, street `lake-road`, town `new-delhi`, pin `110001`. **A town may hold a `-`**; the pin is what follows the last one. House and street never hold a comma.

`TwoWayAddress(card)` gets any `OldAddress`:

- The old methods pass on to the card. The new methods read from it.
- `change(field, value)` sets one field, `house`, `street`, `town` or `pin`, and leaves the other three as they are. `value` is a text; a town comes in small letters. It returns true.
- `change` returns false and does not touch the card when the field has another name, or when a pin is not exactly 6 digits with the first from 1 to 9.
- An accepted `change` calls `setLines` of the card **exactly once**, also when the value is the same as before.

Others may write on the card directly, at any time. Both sides must always show what the card holds **now**. A `TwoWayAddress` may itself be given a `TwoWayAddress` as its card.

In Python the method is `set_lines`.
