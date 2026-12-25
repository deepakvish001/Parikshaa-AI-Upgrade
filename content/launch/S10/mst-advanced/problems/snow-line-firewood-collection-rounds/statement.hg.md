Pahadon me `n` gaon aur `m` do-tarfa sadkein hain. Sadak `i` gaon `u[i]` aur `v[i]` ko jodti hai aur uski chadhai `w[i]` hai. Shuru me gaon `j` me `a[j]` gatthar lakdi rakhi hai.

Phir ek ke baad ek `q` events hote hain:

- `1 x y`: gaon `x` ke log `y` aur gatthar jama karte hain.
- `2 x y`: engine power `y` wala truck gaon `x` se chalta hai. Wo sirf un sadkon par chal sakta hai jinki chadhai `y` ya usse kam ho. Wo **har us gaon jata hai jahan pahunch sakta hai**, `x` samet, aur unke saare gatthar le leta hai. Un gaon me `0` gatthar bachte hain.

**Har type 2 event ke liye batao ki truck kitne gatthar leta hai.**

Function `collectWood(n, m, q, a, u, v, w, type, x, y)` likho (Python aur C me: `collect_wood`) jo ye jawab kram se lautaye.
