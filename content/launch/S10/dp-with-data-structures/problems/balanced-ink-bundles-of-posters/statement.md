Posters come off a press in one long row. Each poster is either colour (`C`) or black (`B`). The row is written as a string `s`.

A worker cuts the row into bundles. Every bundle is a group of neighbouring posters, and every poster is in exactly one bundle. A bundle is **balanced** if the number of colour posters and the number of black posters in it differ by at most `D`.

**Count the ways to cut the row so that every bundle is balanced.** Two ways differ if some cut is in a different place. Print the count modulo `1000000007`.

Write the function `countBundles(s, D)` (in Python and C: `count_bundles`) that returns it.
