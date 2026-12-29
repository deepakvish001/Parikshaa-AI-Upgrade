Ek office me `1` se `n` numbered `n` desks hain. Desk `i` par clerk ya to form par stamp lagata hai (`next[i] = 0`) ya desk `next[i]` par bhejta hai. Tum desk `s` se shuru karte ho. Kai desks ek hi desk par bhej sakte hain, aur desk khud par bhi.

**Har visit ke liye wo pehla desk print karo jahan tum doosri baar pahunchte ho, ya `-1` agar koi desk repeat hone se pehle stamp lag jaaye.**

`firstRepeat(nxt, s)` function likho (Python aur C me: `first_repeat`) jo `s` se links follow kare aur wo desk, ya `-1`, lautaaye. Size `n + 1` ka `seen` array rakho: har desk par pahunchte hi mark karo, aur pehle se mark desk par ruk jao. Asli pointers use karo, ya `nxt` array hi, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Repeat hone wala desk hamesha `s` nahi hota. Raasta pehle kuch desks se guzar kar loop me gir sakta hai. Jawab wo desk hai jahan raasta loop me pehli baar ghusta hai.
