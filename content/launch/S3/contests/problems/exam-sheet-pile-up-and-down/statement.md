After the exam, the invigilator has a pile of `n` answer sheets. Every roll number from `1` to `n` is in the pile exactly once. `pile[i]` is the roll number of the `i`-th sheet from the top.

He wants to take the sheets out in the order `1, 2, 3, ..., n`. He looks at the sheets one by one, **from the top to the bottom**. Whenever he sees the roll number he needs next, he pulls that sheet out and then needs the number after it.

When he reaches the bottom, he does not jump back to the top. His next pass goes **from the bottom to the top**, the one after that goes down again, and so on. He stops as soon as he has taken sheet `n`.

A pulled sheet leaves an empty slip in its place, so the pile always has `n` places, and he looks at the slips too. A pass that runs to the end is `n` looks. The last pass stops at the place of sheet `n`.

**Find how many passes he starts, and how many times in total he looks at a place of the pile.**

Write the function `sheetPasses(pile)` (in Python and C: `sheet_passes`) that returns these two numbers.
