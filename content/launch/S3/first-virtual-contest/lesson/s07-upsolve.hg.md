**Upsolving** yaani round ke baad wo problems hal karna jo round me chhoot gaye. Zyaadatar seekhna yahin hota hai. Ise 24 ghante ke andar karo, jab tak yaad hai ki kya try kiya tha.

1. Har unsolved problem 20 se 30 minute akele try karo.
2. Phir bhi atke? Sirf pehla hint padho, aur phir try karo.
3. Poora solution padho, band karo, aur khaali file me code khud likho. Accept karwao.
4. Har WA, TLE ya unsolved problem ke liye error log me 1 row likho.

**Error log** 1 table hai jo aap mahino tak rakhte ho:

| Problem | Maine kya try kiya | Bug ya chhoota idea | Fix | Seekh |
|---|---|---|---|---|
| Padosi jode (udaharan 1) | `int` me sabse bada `a[i] + a[i + 1]` | 10^9 + 10^9 overflow | `long long` | 2 badi values ke sum ko 64 bits chahiye |
| Record din (udaharan 2) | `best = 0`, gino `b > best` | readings negative ho sakti hain | `best = LLONG_MIN` | har input se neeche shuru karo |

Hafte me ek baar seekh wala column upar se neeche padho. Wahi kuch galtiyan lautti hain; unhe ek saath dekhna hi unhe rokta hai.
