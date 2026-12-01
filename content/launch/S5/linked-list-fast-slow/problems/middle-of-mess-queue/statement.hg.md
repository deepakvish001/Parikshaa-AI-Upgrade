Hostel mess me dinner ka time hai. Special kheer ke liye students ek queue me khade hain, aur har student ke haath me ek token hai. Har student ko sirf ye yaad hai ki uske **theek peeche** kaun khada hai. Students `1` se `n` tak numbered hain, par numbers sirf label hain: queue kisi bhi kram me ho sakti hai.

`h` sabse aage khada student hai. Har student `i` ke liye, `next[i]` wo student hai jo `i` ke theek peeche hai, ya `0` agar `i` aakhri hai.

Maharaj ji pehla katora queue ke **beech** me khade student ko dete hain. Aage se jagahein gino: sabse aage wala student jagah 1 par hai, uske peeche wala jagah 2 par, aur aise hi aage. Odd ginti ke students me ek beech hota hai. Even ginti me do beech hote hain, aur kheer **doosre** wale ko milti hai, jo peeche ki taraf hai.

**Har queue ke liye, beech wale student ka token number print karo.**

Ek function `middleNode(nxt, head)` likho jo beech wala student lautaye. Queue par **ek baar** chalo, aur `O(1)` extra memory use karo: queue par chalne wale do marker, uski copy nahi. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** `n = 6` ke liye beech jagah 3 aur 4 hain. Jawab jagah 4 hai. `n = 2` ke liye jawab jagah 2 hai, aakhri student.
