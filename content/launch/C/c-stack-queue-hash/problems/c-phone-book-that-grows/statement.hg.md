Hospital ki desk ek phone book rakhti hai: har patient id ka ek phone number. Book **buckets** ki table hai, aur har bucket ek linked list hai.

Book ke rules:

- Id bucket `id % m` mein jaati hai, jahan `m` buckets ki ginti hai. Shuru mein `m = 1`.
- Nayi id apni list ke **head** par lagti hai. Jo id pehle se hai, uska sirf number badalta hai; node wahin rehta hai.
- Nayi id judne ke turant baad, agar ids ki ginti **`2 * m` se zyada** ho, to table `2 * m + 1` buckets ki ho jaati hai.
- Badhane ke liye purane buckets `0, 1, ..., m-1` par chalo, har list head se tail tak, aur har node ko uski nayi list ke head par lagao.

**`putNumber` aur `findNumber` likho.** `int putNumber(Book *b, int id, int num)` number store karta hai, aur agar isi call se table badhi to nayi bucket count lautata hai, warna `0`. `int findNumber(const Book *b, int id, int *pos)` number lautata hai aur `*pos` mein node ki jagah likhta hai (head `1` hai), ya id na ho to `-1` lautata hai.
