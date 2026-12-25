Ek courier hub me ek patli sorting deewar hai jisme `h` rows aur har row me `w` dabbe hain. Parcel ek baar me ek row girta hai. Jis dabbe me wo hai wahi tay karta hai ki aage kya hoga:

- `L`: wo agli row me, ek column left jaata hai.
- `D`: wo agli row me, usi column me jaata hai.
- `R`: wo agli row me, ek column right jaata hai.
- `X`: dabba jam hai. Parcel hamesha ke liye isi dabbe me atak jaata hai.

Jo chaal deewar ke bahar le jaaye (column 1 me `L`, column `w` me `R`), wo seedhi neeche jaati hai. Din me workers deewar badalte hain, aur testers uske hisson se parcels bhejte hain.

**`q` events ko kram se handle karo:**

- `1 i s`: row `i` ke dabbe badal jaate hain, naye dabbe string `s` me hain.
- `2 l r c`: ek parcel row `l` ke column `c` me daala jaata hai. Row `r` paar karne ke baad use nikaal lete hain. Agar wo row `i`, column `x` me atka to `i x` batao. Agar row `r` paar karke ab column `x` me hai to `0 x` batao.

Function `trackParcels(h, w, wall, events)` likho (Python aur C me: `track_parcels`) jo type 2 events ki reports lautaye.
