Ab values ko repeat hone do: `7 7 7 7 2 7 7` ek sorted array `2 7 7 7 7 7 7` ka ghooma hua roop hai. Pichhle section ke dono ideas toot jaate hain.

- **Turn wala sawaal monotone nahi rehta.** `a[i] <= a[n - 1]` matlab `a[i] <= 7`, aur ye har jagah true hai. First true kehta hai turn index 0 par hai, par 2 index 4 par hai. Hal kiya udaharan 2 theek yahi print karta hai.
- **Sorted-half test jhooth bol sakta hai.** Jab `a[lo]`, `a[mid]` aur `a[hi]` teeno 7 hon, to left half `7 7 7 7` ho sakta hai, jo sorted hai, ya `7 2 7 7`, jo nahi. Jo hum dekh sakte hain usme kuch bhi 2 cases ko alag nahi karta.

Search ke andar aam fix: jab `a[lo] == a[mid] && a[mid] == a[hi]`, aur `a[mid]` x nahi hai, to koi end bhi x nahi ho sakta. To dono ends chhodo: `lo++` aur `hi--`. Baaki har case me purana test kaam karta hai. Agar `a[lo] <= a[mid]` aur 3 values sab barabar nahi, to left half ke andar turn hone se `a[lo] == a[mid] == a[hi]` banna padta, to left half sorted hai.

Ye fix har round me har taraf sirf 1 step chalta hai, to worst case O(n) hai. Hal kiya udaharan 2 ise 1000 values par naapta hai, sab 7 siwaay ek 2 ke. 2 dhoondhne me 501 tak probes lagte hain, aur 1000 saat me gayab 5 dhoondhne me 500. **Worst case me koi tareeka isse behtar nahi kar sakta.** Akela 2 1000 cells me se kisi me bhi baith sakta hai, aur har wo cell jo humne nahi padhi wahi ho sakti hai.

**Bahut queries ho to kya karein.** Har query par O(n) mat do. Turn **ek baar** seedhe scan se dhoondho: pehla i jahan `a[i] < a[i - 1]`, ya 0 agar aisa koi i nahi. Ye O(n) hai, ek baar. Phir har query 2 sorted runs, `[0, turn - 1]` aur `[turn, n - 1]`, par plain template O(log n) me chalati hai. Kul O(n + q log n), aur scan kabhi dohraaya nahi jaata.

> **Note:** Bina repeats wale rotated array par, pehla i jahan `a[i] < a[i - 1]` wahi turn hai jo `a[i] <= a[n - 1]` ka first true deta hai. Scan bas wo version hai jo values repeat hone par bhi sahi rehta hai.
