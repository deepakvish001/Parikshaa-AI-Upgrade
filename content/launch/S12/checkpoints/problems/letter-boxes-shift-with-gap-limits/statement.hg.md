Post office ke `n` letter box ek seedhe highway par kram se hain. Highway ke marks integers hain, aur negative bhi ho sakte hain. Gaon wale box `i` ko mark `a[i]` par chahte hain. Us jagah se door rakhne ka kharch `w[i]` rupaye prati mark hai.

Mail van ko padosi boxes ke beech ek niyam chahiye: agar box `i` mark `x[i]` par hai, to box `i + 1` aise mark `x[i+1]` par ho jahan `l[i] ≤ x[i+1] − x[i] ≤ r[i]`. Saare marks integers hain.

**Har box ke liye aisa mark chuno ki niyam chale aur total kharch, `w[i] · |x[i] − a[i]|` ka sum, sabse kam ho. Wo sabse kam kharch batao.**

Function `cheapestShift(a, w, l, r)` likho (Python aur C me: `cheapest_shift`) jo kharch lautaye.
