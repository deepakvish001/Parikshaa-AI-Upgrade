`r` rows aur `c` columns ke grid me **`S` se `T` tak moves ki sabse chhoti list likho.** Agar khazana `T` tak pahunch hi nahi sakte, to jawab `-1` hai.

- `#` deewar hai, `.` khuli jagah.
- Ek move me side wale padosi square par jaate ho: `U` (upar), `D` (neeche), `L` (baayen) ya `R` (daayen).
- Grid se bahar ya deewar par nahi ja sakte.
- Agar kai sabse chhoti lists hain, to dictionary order me sabse pehli wali lo, jahan `D < L < R < U`.

`treasureMoves(grid)` likho (Python aur C me: `treasure_moves`) jo moves ki string ya `"-1"` lautaye.
