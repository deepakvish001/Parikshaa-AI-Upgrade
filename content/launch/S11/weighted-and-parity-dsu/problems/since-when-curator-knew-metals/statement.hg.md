Ek museum me `n` purane coins hain. Har coin **gold** ya **silver** ka hai, par kisi ko pata nahi kaunsa. Touchstone test sirf do coins ko compare kar sakta hai. Curator ek diary me `q` lines likhti hai:

- `1 a b t` ek test result hai: coins `a` aur `b` **same** metal ke hain (`t = 0`) ya **different** metal ke (`t = 1`).
- `2 a b` coins `a` aur `b` ke baare me ek sawaal hai.

Kuch results galat hain. Koi result **ignore** hota hai agar wo pehle accept hue saare results ke saath sach nahi ho sakta. Baaki har result accept hota hai.

Curator do coins ka relation tab *jaanti* hai jab accepted results "same ya different" ka sirf ek hi jawab chhodte hain.

**Har sawaal ke liye us diary line ka number print karo jiske baad curator ko relation pehli baar pata chala, aur phir `same` ya `different`. Agar abhi tak pata nahi to `unknown` print karo.** Lines 1 se `q` tak numbered hain, aur sawaal bhi lines me ginte hain. Coin apne aap se hamesha same hai: `a = b` par `0 same` print karo.

Function `sinceWhen(n, diary)` likho (Python aur C me: `since_when`) jo har sawaal ke liye line number aur same ke liye `0` ya different ke liye `1` lautaye, ya pata na ho to `(-1, -1)`.
