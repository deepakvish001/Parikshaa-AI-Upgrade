Class `Signal` likho, jo `r` seconds `RED`, phir `g` seconds `GREEN`, phir `y` seconds `YELLOW`, phir `RED`, waise hi dikhaye. `RED` par `r` seconds bache ke saath shuru. Ek rang ka time khatam hote hi agla rang poore time ke saath dikh raha hota hai.

- `Signal(long r, long g, long y, long c)`.
- `void pass(long t)`: `t` seconds beet-te hain.
- `void hurry()`: ruki train button dabaati hai. Sirf `GREEN` par `c` se zyada seconds bache hon to bacha time `c` ho jaata hai. Warna kuch nahi, aur dabaana yaad nahi rakha jaata.
- `void fail()`: `BLINK` par jao aur time beetne par wahin raho.
- `void fix()`: sirf `BLINK` par, `r` seconds ke saath `RED` par wapas.
- `String show()`: rang aur bache seconds, jaise `GREEN 7`; `BLINK` par sirf `BLINK`.

Chaaho to har rang ki apni class ek interface ke peechhe rakho.
