Ek chhota station counter har ticket ki ek row print karta hai, aur clerk chahta hai ki columns ek seedh mein aayein.

**Function `void printTicket(const string& name, int seat, double fare)` likho.** Ye teen columns wali ek line print karta hai, beech mein `|`:

- `name`: kam se kam `10` characters chauda, **left** mein, khaali jagah `.` se bhari
- `seat`: kam se kam `4` characters chauda, **right** mein, khaali jagah `0` se bhari
- `fare`: decimal point ke baad hamesha `2` digits, kam se kam `9` characters chauda, **right** mein, khaali jagah `*` se bhari

Column se lambi value poori print hoti hai. Line ke ant mein newline hai. `main` tickets padhta hai, har ek ke liye aapka function call karta hai aur phir `tickets` aur unki ginti print karta hai.
