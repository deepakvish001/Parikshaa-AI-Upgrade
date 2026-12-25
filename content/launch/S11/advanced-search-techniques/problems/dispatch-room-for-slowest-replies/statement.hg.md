Ek lambe highway par `n` police stations hain. Station `i` kilometre `p_i` par hai. Tumhe ek dispatch room kisi integer kilometre `x` par banana hai. Room jab station `i` ko call karta hai, to reply aane me `w_i * |x - p_i| + c_i` seconds lagte hain.

Buri raat me sirf slow replies matter karte hain. Kisi jagah `x` ka **score**, `x` par `k` sabse bade reply times ka sum hai.

**Wo integer `x` batao jiska score sabse chhota ho, aur wo score bhi.** `x` koi bhi integer ho sakta hai, negative bhi, aur kisi station par bhi. Agar kai jagahon ka score sabse chhota ho, to sabse chhota `x` lo.

Function `bestDispatch(n, k, p, w, c)` likho (Python aur C me: `best_dispatch`) jo `x` aur score lautaye.
