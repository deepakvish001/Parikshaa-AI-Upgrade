`n` coins hain, har ek **gold** ya **silver**, aur `q` lines ki diary:

- `1 a b t` test result hai: coins `a` aur `b` **same** metal ke hain (`t = 0`) ya **different** (`t = 1`).
- `2 a b` coins `a` aur `b` ke baare me sawaal hai.

Result **ignore** hota hai agar wo pehle accept hue saare results ke saath sach nahi ho sakta. Do coins ka relation tab *pata* hai jab accepted results "same ya different" ka ek hi jawab chhodte hain.

**Har sawaal ke liye us diary line ka number print karo jiske baad relation pehli baar pata chala, aur phir `same` ya `different`. Abhi tak pata nahi to `unknown` print karo.** Lines 1 se `q` tak numbered hain, sawaal bhi ginte hain. `a = b` par `0 same` print karo.

Function `sinceWhen(n, diary)` likho (Python aur C me: `since_when`) jo har sawaal ke liye line number aur same ke liye `0` ya different ke liye `1` lautaye, ya pata na ho to `(-1, -1)`.
