**Ek `R` by `C` bhatte ke har chamber ke liye shift (din ya raat) chuno taaki total kharch sabse kam ho, aur wo kharch batao.**

- Chamber `(i, j)` pakane ka kharch din me `day[i][j]` aur raat me `night[i][j]` hai.
- **Saanjhi deewar** (agal-bagal ya upar-neeche chambers): dono **same** shift me hon to deewar ka number do: `(i, j)` aur `(i, j+1)` ke beech `right[i][j]`, `(i, j)` aur `(i+1, j)` ke beech `down[i][j]`.
- **Kone ka flue** jahan rows `i, i+1` aur columns `j, j+1` milte hain: ye do tirchhe jodon ke liye hai, `(i, j)` ke saath `(i+1, j+1)`, aur `(i, j+1)` ke saath `(i+1, j)`. In me se **har** us jode ke liye jiske chambers **alag** shifts me hain, `corner[i][j]` do.

Function `cheapestPlan(R, C, day, night, right, down, corner)` likho (Python aur C me: `cheapest_plan`). C, C++, Java aur JavaScript me har table ek flat list hai, row ke baad row.
