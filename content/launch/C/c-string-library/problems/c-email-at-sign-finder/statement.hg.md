Office ke mail desk par visitors ke type kiye `t` addresses aate hain. Address **good** tab hai jab ye sab sahi hon:

- usme theek ek `@` ho, aur usse pehle kam se kam ek character ho;
- `@` ke baad kahin ek `.` ho;
- aakhri `.` aur `@` ke beech kam se kam ek character ho, aur uske baad bhi kam se kam ek character ho.

**`int split_address(const char *s, int *at, int *dot)` likho.** Good address ke liye ye `@` ka index `*at` mein, aakhri `.` ka index `*dot` mein rakhe aur `1` lautaye. Warna `0` lautaye. Index `0` se shuru hote hain.

Aas paas ka program good address ke teen tukde print karta hai: user (`@` se pehle), domain (`@` aur aakhri `.` ke beech) aur ending (aakhri `.` ke baad).
