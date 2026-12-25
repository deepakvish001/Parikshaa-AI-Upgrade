A brick kiln is a grid of chambers with `R` rows and `C` columns. Each chamber is fired either in the **day shift** or in the **night shift**. Firing chamber `(i, j)` costs `day[i][j]` in the day and `night[i][j]` at night.

Two more costs depend on the neighbours.

- **A shared wall** (two chambers side by side or one above the other) cracks if both are fired in the **same** shift, because they are hot together. This costs the number written for that wall: `right[i][j]` for the wall between `(i, j)` and `(i, j+1)`, and `down[i][j]` for the wall between `(i, j)` and `(i+1, j)`.
- **A corner flue** sits where four chambers meet, in rows `i, i+1` and columns `j, j+1`. It serves the two diagonal pairs: `(i, j)` with `(i+1, j+1)`, and `(i, j+1)` with `(i+1, j)`. For **each** of these two pairs whose chambers are in **different** shifts, it must be heated again, which costs `corner[i][j]`.

**Choose a shift for every chamber so that the total cost is as small as possible, and find that cost.**

Write the function `cheapestPlan(R, C, day, night, right, down, corner)` (in Python and C: `cheapest_plan`). In C, C++, Java and JavaScript every table is one flat list, row by row.
