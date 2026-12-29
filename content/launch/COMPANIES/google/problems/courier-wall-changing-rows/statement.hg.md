Ek deewar me `h` rows aur har row me `w` dabbe hain. Parcel ek baar me ek row girta hai, aur uska dabba chaal tay karta hai:

- `L`: agli row, ek column left.
- `D`: agli row, wahi column.
- `R`: agli row, ek column right.
- `X`: jam. Parcel hamesha ke liye isi dabbe me atak jaata hai.

Jo chaal deewar ke bahar le jaaye (column 1 me `L`, column `w` me `R`), wo seedhi neeche jaati hai.

**`q` events ko kram se handle karo:**

- `1 i s`: row `i` ke naye dabbe string `s` me hain.
- `2 l r c`: parcel row `l` ke column `c` me daala jaata hai aur row `r` paar karne ke baad nikaal liya jaata hai. Row `i`, column `x` me atka to `i x` batao. Row `r` paar karke ab column `x` me hai to `0 x` batao.

Function `trackParcels(h, w, wall, events)` likho (Python aur C me: `track_parcels`) jo type 2 events ki reports lautaye.
