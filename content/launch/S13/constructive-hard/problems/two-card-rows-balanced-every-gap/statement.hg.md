**`n = 2^k` cards ki do rows aisi batao ki har gap `d` par theek aadhe pairs ka rang ek jaisa ho.** Har allowed input ke liye ye mumkin hai. Agar kai jawab hon, to koi bhi ek print karo.

- Har card laal (`R`) ya neela (`B`) hai. Row ki jagahon ke number `1` se `n` hain.
- Gap `d` (`1 ≤ d ≤ n - 1`) ke liye wo saare pairs lo jo ek hi row me theek `d` jagah door hain, dono rows milakar. Ye `2 · (n - d)` pairs hain.
- **Pehli** row ke `k + 1` cards pehle se tay hain: jagah `1` ka card, aur `i = 1, 2, ..., k` ke liye jagah `2^(i-1) + 1` ke cards. Yaani jagah `1, 2, 3, 5, 9, 17, ...`.
- Doosri row khuli hai.

Function `cardRows(k, fixed)` likho (Python aur C me: `card_rows`) jo dono rows lautaye.
