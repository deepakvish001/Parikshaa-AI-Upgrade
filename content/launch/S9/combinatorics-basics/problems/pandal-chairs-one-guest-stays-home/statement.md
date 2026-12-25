A Ramlila pandal has chairs numbered 1, 2, 3 and so on, in one row from the stage. `n` guests are invited. Guest `i` will only sit on a chair with a number from `1` to `a[i]`. Every guest who comes needs one chair, and no chair takes two guests.

One guest may fall ill and stay home. The organiser wants to be ready for each case.

**For every `i`, count the ways to seat all the other `n - 1` guests** when guest `i` stays home. Two ways are different if some guest sits on a different chair. Print each count modulo `1000000007`.

Write the function `countWithout(a)` (in Python and C: `count_without`) that returns the `n` counts in the order of the guests.
