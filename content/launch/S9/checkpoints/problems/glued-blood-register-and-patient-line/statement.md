At a blood camp, the volunteer types the group of every collected bag into one long line, with **no spaces**. A group is one of `O`, `A`, `B`, `AB`, followed by `+` or `-`. So `AB-O+` means two bags: first `AB-`, then `O+`. The patients waiting for blood are typed the same way, in the order they stand in line.

A bag can be given to a patient only if both rules hold:

- every letter `A` or `B` in the bag's group is also in the patient's group (an `O` bag has no such letter);
- a `+` bag can go only to a `+` patient.

The patients come one by one. Each gets **one** bag: among the bags still left that can be given to her, the one **typed earliest**. If there is none, she gets nothing and leaves.

**Find how many patients get a bag, and the position in the register of the first bag that is left at the end** (positions start at `1`; give `0` if no bag is left).

Write the function `serveLine(bags, patients)` (in Python and C: `serve_line`) that returns these two numbers.
