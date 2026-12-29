Banner `n` letter cards ki linked list hai. **Har banner ke liye zyada se zyada ek card hata kar wo dono taraf se same padha jaaye to `YES`, warna `NO` print karo.** Jaise `madaam` se ek `a` hata kar `madam` banta hai; `mithai` theek nahi ho sakta.

Cards `1` se `n` numbered hain. Card `h` sabse pehle latka hai, `next[i]` card `i` ke theek baad wala card hai (`i` aakhri ho to `0`), aur card `i` par lowercase letter `ch[i]` hai.

`canFixWithOne(nxt, ch, n, head)` function likho (Python aur C me: `can_fix_with_one`) jo ek banner ka jawab de. `O(1)` extra memory use karo: letters ko nayi list ya string me copy mat karo. Check karte waqt chain ke hisse ulte kar sakte ho, par return se pehle **har link ko waisa hi chhodo** jaisa mila tha. Asli nodes bana sakte ho, ya arrays hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Jis pehle joda par cards match nahi karte, wahan do cards me se koi hata sakte ho, aur kabhi sirf ek se kaam banta hai.
