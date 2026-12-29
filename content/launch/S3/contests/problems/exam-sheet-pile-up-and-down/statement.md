**Find how many passes are started, and how many times in total a place of the pile is looked at.**

`pile[i]` is the roll number of the `i`-th answer sheet from the top. Every roll number from `1` to `n` is in the pile exactly once. The sheets must be taken out in the order `1, 2, 3, ..., n`.

- The first pass looks at the places one by one, **from the top to the bottom**. Whenever the roll number needed next is seen, that sheet is pulled out and the number after it is needed.
- At the bottom there is no jump back to the top: the next pass goes **from the bottom to the top**, the one after that goes down again, and so on.
- It stops as soon as sheet `n` is taken.
- A pulled sheet leaves an empty slip in its place, so the pile always has `n` places, and slips are looked at too.
- A pass that runs to the end is `n` looks. The last pass stops at the place of sheet `n`.

Write the function `sheetPasses(pile)` (in Python and C: `sheet_passes`) that returns these two numbers.
