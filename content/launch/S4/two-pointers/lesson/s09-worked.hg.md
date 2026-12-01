Hal kiye udaharan 1 se 4 pichhle sections me hain. 5th apne tests input se padhta hai. Ek tiffin service har box me 2 dishes pack karti hai, aur box `k` calories ke andar rehna chahiye. Pehli line tests ki ginti deti hai. Har test `n` aur `k` deta hai, phir `n` numbers **kisi bhi kram** me.

Program pehle sort karta hai. Phir opposite-end pointers se 2 sawaalon ke jawab deta hai.

**Kitne pairs ka jod zyada se zyada `k` hai?** Agar `a[l] + a[r] ≤ k`, to `a[l]` `l + 1` se `r` tak ki har value ke saath bhi fit hota hai, kyunki wo `a[r]` se badi nahi hain. Ye ek saath `r - l` pairs hain. Unhe jodo aur `l` badhao. Agar jod bahut bada hai, to `a[r]` bache kisi ke saath fit nahi hota, to `r` badhao.

**Kaunsa pair jod `k` ke sabse kareeb hai?** Usi tarah chalo aur best jod yaad rakho.

| test | numbers | k | pairs ≤ k | sabse kareeb jod |
|---|---|---|---|---|
| 1 | 320 150 90 410 260 180 | 500 | 10 | 500 |
| 2 | 70 80 90 95 99 | 100 | 0 | 150 |
| 3 | 2000000000 1500000000 1499999999 7 | 3000000000 | 4 | 2999999999 |

Test 2 me koi pair fit nahi hota, to sabse kareeb jod, 150, `k` se upar hai. Test 3 me jod 3.5 · 10^9 ke aas-paas hain, to C++ me `long long` aur Java me `long` chahiye.
