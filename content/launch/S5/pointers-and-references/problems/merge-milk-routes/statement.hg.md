`1` se `n` numbered `n` doodh ke packets hain, packet `i` ka delivery time `time[i]` minute hai, aadhi raat ke baad (`1` se `1440`). Wo **route A** aur **route B** banate hain, do linked lists, dono pehle se time order me. `a` aur `b` unke pehle packets hain, aur `next[i]` apne route par packet `i` ke baad wala, ya `0` agar aakhri. Ek route khaali (`0`) ho sakta hai, dono nahi.

**Dono ko time order me ek route banao aur packet numbers order me print karo.** **Time same ho to route A wala pehle**. Ek route khatam ho jaaye to doosre ka baaki peechhe.

`mergeRoutes(tm, nxt, a, b)` function likho (Python aur C me: `merge_routes`) jo nayi list me copy kiye bina **packets dobara jode** aur pehla packet lautaaye. Asli nodes use kar sakte ho, ya arrays hi, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Naye route ke aakhri packet ka pointer `tail` rakho, dummy se shuru. Har step me ek packet `tail` ke peechhe jodo aur `tail` aage badhao. Ant me ek link bacha route jod deta hai.
