The fuel bowser at the hangar has a meter with **19 digits**. It always shows all of them, leading zeros included. Every digit is made of 7 small lamps named `a` to `g`, and each number lights exactly these:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| lit lamps | abcdef | bc | abdeg | abcdg | bcfg | acdfg | acdefg | abc | abcdefg | abcdfg |

A lamp wears out only at the moment it **goes from dark to lit**. While fuel is pumped, the meter counts up one litre at a time, from `L` to `R`.

**For every refill, find how many times a lamp goes from dark to lit while the meter counts from `L` to `R`.** Add up all 19 digits. The lamps already lit when the meter shows `L` do not count.

Write the function `lampsLit(L, R)` (in Python and C: `lamps_lit`) that returns this number.
