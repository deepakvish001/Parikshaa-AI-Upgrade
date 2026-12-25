School ke treasure hunt me maidaan `r` rows aur `c` columns ka grid hai. `#` deewar hai, `.` khuli jagah, `S` wahan hai jahan tumhari team khadi hai aur `T` khazana hai. Ek move me side wale padosi square par jaate ho: `U` (upar), `D` (neeche), `L` (baayen) ya `R` (daayen). Grid se bahar ya deewar par nahi ja sakte.

Team ko moves ek parchi par likhne hain. **`S` se `T` tak moves ki sabse chhoti list likho.** Agar kai sabse chhoti lists hain, to dictionary order me sabse pehli wali lo, jahan `D < L < R < U`. Agar khazane tak pahunch hi nahi sakte, to jawab `-1` hai.

Function `treasureMoves(grid)` likho (Python aur C me: `treasure_moves`) jo moves ki string ya `"-1"` lautaye.
