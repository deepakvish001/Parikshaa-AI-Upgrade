The bus depot gets the names of its drivers on slips. Clerks leave stray spaces before and after a name, and they write capital and small letters as they like.

In the input every space is written as `_`; the program turns it back into a space before it calls your code.

**Write `clean` and the class `RosterOrder`.** `clean(raw)` returns the name without the spaces at its two ends. `RosterOrder` is a `Comparator<String>`: compare the two names with all letters made small, by `compareTo`. If they are then the same, compare the names as written, by `compareTo` (so `Ravi` comes before `ravi`).

The program around them is written for you. It puts every cleaned name into a `TreeSet` that uses your order, so two names are one entry only when your order returns `0`. It prints the number of entries, the names joined by ` | `, and the number `first.compareTo(last)`.
