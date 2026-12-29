Class `Barn` likho; farm ke do hain, `1` aur `2`. `enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }` declared hai. Barn mein crops ki list hai, stock kilograms mein, shuru mein khaali.

- `void add(Crop c, long x)`: `c` ke `x` kg jodo, list mein na ho to `c` ko daalo.
- `boolean take(Crop c, long x)`: `c` list mein kam se kam `x` kg ke saath ho to `x` kg hatao aur `true` do; warna kuch mat badlo, `false`. `0` wali crop **list mein rahti hai**.
- `void clear(Crop c)`: `c` ko stock samet list se kaato.
- `void pourInto(Barn other)`: har listed crop (`0` kg wali bhi) `other` mein daalo, aur is barn ki list khaali.
- `String report()`: listed crops `NAME=kg`, ek space se alag, **enum mein declare hone ke order** mein; khaali list par `EMPTY`.

`main` likha hua hai.
