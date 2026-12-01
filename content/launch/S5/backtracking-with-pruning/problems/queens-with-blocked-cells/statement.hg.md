School fest me Ishaan chess club ka stall chalata hai. Uske purane `n × n` board ke kuch squares par syaahi ke daag hain. Daag waala square `#` se dikhaya gaya hai aur saaf square `.` se. Daag par koi piece nahi rakh sakte.

Ishaan ki paheli: board par `n` queens rakho, **har row me ek queen**, sab saaf squares par, aise ki **koi do queens ek doosre par attack na karein**. Ek queen apne column ke har square par aur apne dono diagonals ke har square par attack karti hai.

**Daag sirf syaahi hai.** Wo attack ko nahi rokta. Ek hi column ki do queens, beech me daag ho tab bhi, ek doosre par attack karti hain. Diagonal par bhi yahi niyam hai.

**Print karo ki kitni placements hain.** Do placements tab alag hain jab kisi row ki queen alag column me ho. Agar koi placement nahi hai, to `0` print karo.

Ek recursive function `countPlacements(row, cols, diag1, diag2)` likho (Python aur C me: `count_placements`):

- rows `0` se `row - 1` tak me pehle se ek-ek queen hai;
- `cols`, `diag1` aur `diag2` bitmasks hain: bit `c` tab set hai jab current row ka column `c` column ke raaste se, neeche-right jaate diagonal se, ya neeche-left jaate diagonal se attack me hai;
- ye rows `row` se `n - 1` tak queens rakhne ke tareekon ki ginti lautata hai.

Rows upar se neeche bhari jaati hain, to recursion zyada se zyada `n + 1 = 13` calls gehri hai.
