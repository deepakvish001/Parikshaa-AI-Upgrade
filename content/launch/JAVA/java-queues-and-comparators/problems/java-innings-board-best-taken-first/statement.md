Write the class `Board` with `void add(String name, int runs, int balls)`, which pins an innings, and `String take()`, which removes the best innings and returns its name, or `null` when empty.

The best innings has the **most runs**; among equal runs, **fewer balls** is better; if both are equal, the alphabetically first name. All names are different.

New innings are added and the best taken again and again. The program prints `none` for `null`.
