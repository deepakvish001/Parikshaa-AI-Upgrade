**`int split_address(const char *s, int *at, int *dot)` likho.** Email address **good** tab hai jab:

- theek ek `@`, usse pehle kam se kam ek character;
- `@` ke baad kahin ek `.`;
- aakhri `.` aur `@` ke beech kam se kam ek character, aur baad mein bhi ek.

Good address ke liye `@` ka index `*at` mein, aakhri `.` ka `*dot` mein rakho aur `1` do. Warna `0`. Index `0` se.

Program `t` addresses ke liye call karta hai aur `@` se pehle, `@` aur aakhri `.` ke beech, aur aakhri `.` ke baad wale hisse print karta hai.
