Jaipur ka ek magician table par `n = 2^k` cards ki do rows lagata hai. Har card ki peeth laal (`R`) ya neeli (`B`) hai. Row ki jagahon ke number `1` se `n` hain.

Ek darshak koi gap `d` bolta hai, `1 ≤ d ≤ n - 1`. Tab magician cards ke wo saare pairs dekhta hai jo ek hi row me theek `d` jagah door hain, dono rows milakar. Ye `2 · (n - d)` pairs hain. Trick tab chalti hai jab inme se theek aadhe pairs me dono cards ka rang ek jaisa ho. Ye **har** gap `d` ke liye chalna chahiye.

Mushkil badhane ke liye audience ne **pehli** row ke `k + 1` cards pehle hi tay kar diye hain: jagah `1` ka card, aur `i = 1, 2, ..., k` ke liye jagah `2^(i-1) + 1` ke cards. Yaani jagah `1, 2, 3, 5, 9, 17, ...`. Doosri row khuli hai.

**Dono rows batao.** Audience ke har chunav ke liye ye mumkin hai. Agar kai jawab hon, to koi bhi ek print karo.

Function `cardRows(k, fixed)` likho (Python aur C me: `card_rows`) jo dono rows lautaye.
