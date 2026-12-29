**Choose a shift (day or night) for every chamber of an `R` by `C` kiln so that the total cost is as small as possible, and find that cost.**

- Firing chamber `(i, j)` costs `day[i][j]` in the day and `night[i][j]` at night.
- **Shared wall** (chambers side by side or one above the other): if both are in the **same** shift, pay that wall's number: `right[i][j]` between `(i, j)` and `(i, j+1)`, `down[i][j]` between `(i, j)` and `(i+1, j)`.
- **Corner flue** where rows `i, i+1` and columns `j, j+1` meet: it serves two diagonal pairs, `(i, j)` with `(i+1, j+1)`, and `(i, j+1)` with `(i+1, j)`. For **each** of these pairs whose chambers are in **different** shifts, pay `corner[i][j]`.

Write the function `cheapestPlan(R, C, day, night, right, down, corner)` (in Python and C: `cheapest_plan`). In C, C++, Java and JavaScript every table is one flat list, row by row.
