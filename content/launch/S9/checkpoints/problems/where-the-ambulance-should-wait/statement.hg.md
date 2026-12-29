**Saare points `p` me sabse chhota mumkin score batao.**

- Seedhi sadak par `n` gaon hain. Gaon `i` kilometre `x[i]` par hai aur uski urgency `w[i]` hai.
- Ambulance point `p` par rukti hai, jo **koi bhi real number** ho sakta hai.
- Gaon `i` ka **risk** `w[i] * |x[i] - p|` hai.
- `p` ka score **sabse bade `k` risks ka sum** hai. Alag `p` ke liye ye gaon alag ho sakte hain.

Function `bestCost(n, k, x, w)` likho (Python aur C me: `best_cost`) jo use real number me lautaye.
