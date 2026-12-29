A song has `n` lines, and each line has a tune. Its **pattern** records only **which lines share a tune**: the tune of the first line is called `1`. Going line by line, every tune heard for the first time gets the next number, and a repeated tune keeps its number. For example, the tunes `8 3 8 5` give the pattern `1 2 1 3`.

**All possible patterns of length `n`** are listed in dictionary order: compare the first position where two patterns differ, and the smaller number comes first. The first pattern has serial number `1`.

**Given the tunes of one song, find the serial number of its pattern, modulo `1000000007`.**

Write the function `patternRank(n, tune)` (in Python and C: `pattern_rank`) that returns this number.
