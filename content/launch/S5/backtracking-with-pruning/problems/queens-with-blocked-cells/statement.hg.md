`n × n` board ki har row me ek queen, saaf squares par, bina attack ke, rakhne ke tareeke gino.

`#` daag wala square hai jahan queen nahi rakh sakte, aur `.` saaf. Queen apne column aur dono diagonals ke har square par attack karti hai. **Daag attack nahi rokta:** beech me daag ho tab bhi queens ek-doosre par attack karti hain.

**Placements ki ginti print karo.** Do placements alag hain agar kisi row ki queen alag column me ho. Koi na ho to `0` print karo.

Recursive `countPlacements(row, cols, diag1, diag2)` likho (Python aur C me: `count_placements`):

- rows `0` se `row - 1` me queen pehle se hai;
- `cols`, `diag1`, `diag2` bitmasks hain: bit `c` set hai jab is row ka column `c` column, down-right diagonal ya down-left diagonal se attacked ho;
- wo rows `row` se `n - 1` bharne ke tareekon ki ginti lautata hai.

Rows upar se neeche bharti hain, to recursion zyada se zyada `n + 1 = 13` gehri.
