A bus stand prints tickets. The same ticket object is used as a label, as a number and as a short tag.

**Write the class `Ticket`.** `new Ticket(code, paise)` has two public fields, `code` and `paise`. The fare in `paise` can change later. When JavaScript converts a ticket:

- as **text** (`${t}`, `String(t)`, `join`, and also `t.toString()`): `CODE Rs R.PP`, where `R` is whole rupees and `PP` is two digits of paise;
- as a **number** (`+t`, `t - u`, `t < u`, `Math.max`): the fare in paise;
- with **no clear wish** (`t + u`, `"bus " + t`): only the `code`.

The program around the class is written for you.
