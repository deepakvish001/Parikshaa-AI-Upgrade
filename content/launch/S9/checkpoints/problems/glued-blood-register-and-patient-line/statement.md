**Find how many patients get a bag, and the position of the first bag left at the end** (positions start at `1`; give `0` if no bag is left).

Bags and patients are each typed as one line with **no spaces**. A group is `O`, `A`, `B` or `AB`, followed by `+` or `-`. So `AB-O+` means `AB-`, then `O+`.

A bag can be given to a patient only if:

- every letter `A` or `B` in the bag's group is also in the patient's group (an `O` bag has no such letter);
- a `+` bag goes only to a `+` patient.

The patients come in order. Each gets **one** bag: the **earliest typed** one still left that fits. If none fits, the patient leaves with nothing.

Write the function `serveLine(bags, patients)` (in Python and C: `serve_line`) that returns these two numbers.
