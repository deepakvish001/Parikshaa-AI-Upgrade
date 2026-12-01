Har subah class 7B ke students school assembly ke liye ek line me khade hote hain. Har student ko sirf ye yaad rehta hai ki uske **theek peeche** kaun khada hai. Students `1` se `n` tak numbered hain, aur har ek ka ek roll number hai. Student numbers sirf label hain: line kisi bhi kram me ho sakti hai.

`h` sabse aage khada student hai. Har student `i` ke liye, `next[i]` wo student hai jo `i` ke theek peeche hai, ya `0` agar `i` aakhri hai.

March past ke liye PT sir do group chahte hain. Line ke saath aage se **jagahein** gino: sabse aage wala student jagah 1 par hai, uske peeche wala jagah 2 par, aur aise hi aage. Jagah 1, 3, 5, … wale students pehle aane chahiye, phir jagah 2, 4, 6, … wale. Har group ke andar students apna purana kram rakhte hain.

**Har line ke liye, naye kram me students ke roll numbers print karo, aage se peeche tak.**

Ek function `regroup(nxt, head)` likho jo nayi line **sirf `next` links badal kar** banaye, `O(1)` extra memory ke saath (kuch variables, ya do-ek khaali array slots), aur nayi line ke sabse aage wale student ko lautaye. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** "Odd" ka matlab line me odd **jagah** hai, odd student number nahi aur odd roll number nahi. Student 6 jagah 1 par khada ho sakta hai.
