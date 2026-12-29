Count how many times a lamp goes from dark to lit while a meter counts from `L` to `R`.

- The meter has **19 digits**, always all shown, leading zeros included.
- Each digit has 7 lamps `a` to `g`. Each number lights exactly these:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| lit lamps | abcdef | bc | abdeg | abcdg | bcfg | acdfg | acdefg | abc | abcdefg | abcdfg |

The meter counts up one at a time from `L` to `R`.

**For every refill, count the dark-to-lit changes over all 19 digits.** Lamps already lit when it shows `L` do not count.

Write the function `lampsLit(L, R)` (in Python and C: `lamps_lit`) that returns this number.
