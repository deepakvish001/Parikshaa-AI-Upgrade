Hostel mess apna mahine ka bill notice board par lagata hai. Warden chahta hai ki har column ek seedhi line mein rahe.

**Function `print_row(int room, const char *name, int amount)` likho.** Ye teen columns wali ek line print karta hai, har column ke baad bar `|`:

1. room number, **4 characters chauda, baayein taraf zeros se bhara** (room `42` dikhega `0042`);
2. naam, **10 characters chauda, left mein chipka**, uske baad spaces;
3. amount, **7 characters chauda, right mein chipka**, **hamesha sign ke saath**: zero aur usse upar par `+`, zero se neeche `-`.

Ek line aisi dikhti hai: `|0042|Asha      |   +250|`. Program rows padhta hai aur har row ke liye tumhara function ek baar call karta hai.
