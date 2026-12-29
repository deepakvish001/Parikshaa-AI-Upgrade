`n` numbers wali do circular lists `a` aur `b` hain. **`YES` aur sabse chhota `k ≥ 0` print karo jisse `b` = `a` ko `k` se left rotate kiya hua ho, ya `NO` agar aisa koi `k` nahi.** Har ride ke liye ye karo.

`k` se left rotate matlab har `i` ke liye `b[i] = a[(i + k) % n]`. Ye lists giant wheel ke cabin stickers hain, ride se pehle (`a`) aur baad (`b`), aur kisi sticker ke badalne se har `k` fail ho sakta hai.

Do functions likho. `matchesAt(a, b, k)` true return karta hai jab har `i` ke liye `b[i] == a[(i + k) % n]` ho. `findRotation(a, b)` `0` se `n - 1` tak ka sabse chhota matching `k` return karta hai, ya `-1`. Aas-paas ka program rides padhta hai aur `YES k` ya `NO` print karta hai.

Values repeat ho sakti hain, to ek se zyada `k` chal sakte hain; sabse chhota print karo. `a` aur `b` barabar hon to jawab `YES 0` hai.
