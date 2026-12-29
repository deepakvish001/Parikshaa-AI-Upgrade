**Har letter box ke liye aisa integer mark chuno ki gap ka niyam chale aur total kharch, `w[i] · |x[i] − a[i]|` ka sum, sabse kam ho. Wo sabse kam kharch lautao.**

- Ek seedhe highway par `n` box kram se hain. Marks integers hain aur negative bhi ho sakte hain.
- Box `i` mark `a[i]` par chahiye. Us jagah se door rakhne ka kharch `w[i]` rupaye prati mark hai.
- Agar box `i` mark `x[i]` par hai, to box `i + 1` aise mark `x[i+1]` par ho jahan `l[i] ≤ x[i+1] − x[i] ≤ r[i]`.

Function `cheapestShift(a, w, l, r)` likho (Python aur C me: `cheapest_shift`) jo kharch lautaye.
