Ek courier hub parcels ko ek unchi deewar se sort karta hai jisme `r` rows aur har row me `c` dabbe hain. Har dabbe me ek **flap** hai jiski directions ki list tay hai, jaise `LDR` ya `RR`. `L` matlab neeche-left, `D` matlab seedha neeche aur `R` matlab neeche-right.

Flap apni list baari-baari se use karta hai. Dabbe tak pahunchne wala pehla parcel pehle raaste jaata hai, doosra parcel doosre raaste, aur aise hi aage. List khatam hone par wo shuru se phir chalta hai.

Parcel upar se row 1 ke dabbe me aata hai aur har dabbe ke saath ek row neeche girta hai. Agar koi direction use deewar ke bahar le jaaye (column 1 me `L` ya column `c` me `R`), to wo seedha neeche jaata hai, aur flap wo baari phir bhi ginta hai. Row `r` ke baad wo apne column ke neeche wale bin me girta hai.

Row 1 ke column `j` me `top[j]` parcels daale jaate hain. **Batao har bin me kitne parcels pahunchte hain.**

Function `parcelsAtBottom(r, c, top, flap)` likho (Python aur C me: `parcels_at_bottom`). `flap` me `r * c` lists row ke kram me hain.
