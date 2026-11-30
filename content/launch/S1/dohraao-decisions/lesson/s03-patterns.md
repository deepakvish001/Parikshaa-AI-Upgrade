| Clue in the story | Tool |
|---|---|
| two outcomes | `if-else` |
| one value changed only sometimes | default + `if` |
| bands or slabs ("from 50 to 74") | else-if ladder, ordered |
| a few exact values (day 1..7, a menu number) | `switch` |
| "both", "and also" / "either", "any" | `&&` / `\|\|` |
| something must be safe before you compute | guard first with `&&` |

**The decision table.** For a problem with several cases, make a table like the one above for the triangle: one row per case, the condition that decides it, an example and the expected output. Then:

1. Check the rows **cover every input**: is there an input that matches no row?
2. Check they **do not overlap**, or, if they do, which row must come first. "All equal" is also "two equal", so it must be checked first.
3. Turn the rows into a ladder **in that order**, and use the examples as tests.
