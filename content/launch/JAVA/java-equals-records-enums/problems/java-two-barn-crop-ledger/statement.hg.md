Ek farm mein do godown hain, number `1` aur `2`. Program mein `enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }` pehle se declare hai.

**Class `Barn` likho.** Barn ke paas crops ki list hai, har crop ke saath kilogram mein stock. Shuru mein list khali hai. Ye methods chahiye:

- `void add(Crop c, long x)` `c` ka `x` kg jodta hai, aur `c` list mein na ho to use list mein daalta hai.
- `boolean take(Crop c, long x)`: agar `c` list mein hai aur kam se kam `x` kg hai, to `x` kg nikalo aur `true` return karo. Warna kuch mat badlo aur `false` return karo. Jis crop ka stock `0` ho jaaye wo **list mein rehti hai**.
- `void clear(Crop c)` `c` ko list se hata deta hai, stock kitna bhi ho.
- `void pourInto(Barn other)` har listed crop (`0` kg wali bhi) `other` mein jodta hai, aur is barn ki list khali chhodta hai.
- `String report()` listed crops ko `NAME=kg` ke roop mein, ek space se alag, **enum ke declare kiye order mein** return karta hai. Khali list ke liye `EMPTY` return karta hai.

`main` likha hua hai: wo commands padhta hai aur tumhare methods call karta hai.
