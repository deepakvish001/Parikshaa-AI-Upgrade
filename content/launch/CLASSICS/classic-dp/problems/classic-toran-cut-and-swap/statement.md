For the Navratri fair, Meena has a toran: a row of flags on one thread. Each flag has a colour, written as a lowercase letter, so the toran is a string `s`.

Her brother may **retie** a piece of the toran. A piece with one flag stays as it is. A longer piece is cut at one place into a left part and a right part, both with at least one flag. The two parts are then either kept in their order or swapped. After that, each part is retied by the same rule, on its own.

Meena sees a toran `t` of the same length on the stage. **Decide whether `t` can be made from `s` by retying the whole toran.** You may choose every cut and every swap.

Write the function `canRetie(s, t)` (in Python and C: `can_retie`) that returns true or false.
