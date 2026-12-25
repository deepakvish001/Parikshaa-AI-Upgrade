Ek eent bhatta `R` rows aur `C` columns ke chambers ka grid hai. Har chamber ya to **din ki shift** me pakta hai ya **raat ki shift** me. Chamber `(i, j)` ko din me pakane ka kharch `day[i][j]` aur raat me `night[i][j]` hai.

Do aur kharch padosiyon par tike hain.

- **Saanjhi deewar** (do chambers jo agal-bagal ya upar-neeche hain) tab darakti hai jab dono **same** shift me pakein, kyunki dono saath garam hote hain. Kharch us deewar ka number hai: `(i, j)` aur `(i, j+1)` ke beech `right[i][j]`, aur `(i, j)` aur `(i+1, j)` ke beech `down[i][j]`.
- **Kone ka flue** wahan hota hai jahan rows `i, i+1` aur columns `j, j+1` ke chaar chambers milte hain. Ye do tirchhe jodon ke liye hai: `(i, j)` ke saath `(i+1, j+1)`, aur `(i, j+1)` ke saath `(i+1, j)`. In dono me se **har** us jode ke liye jiske chambers **alag** shifts me hain, flue dobara garam karna padta hai, kharch `corner[i][j]`.

**Har chamber ki shift chuno taaki total kharch sabse kam ho, aur wo kharch batao.**

Function `cheapestPlan(R, C, day, night, right, down, corner)` likho (Python aur C me: `cheapest_plan`). C, C++, Java aur JavaScript me har table ek flat list hai, row ke baad row.
