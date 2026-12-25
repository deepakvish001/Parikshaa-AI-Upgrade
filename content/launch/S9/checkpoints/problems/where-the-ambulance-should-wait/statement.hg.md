Ek seedhi sadak par `n` gaon hain. Gaon `i` kilometre `x[i]` par hai aur uski urgency `w[i]` hai. District ek ambulance ko sadak ke point `p` par intezaar me rakhega. `p` **koi bhi real number** ho sakta hai, sirf poora kilometre nahi.

Gaon `i` ka **risk** `w[i] * |x[i] - p|` hai. Health board sab gaon ko barabar nahi ginta: point `p` ka uska score **sabse bade `k` risks ka sum** hai. Alag `p` ke liye ye `k` gaon alag ho sakte hain.

**Sabse chhota mumkin score batao.**

Function `bestCost(n, k, x, w)` likho (Python aur C me: `best_cost`) jo use real number me lautaye.
