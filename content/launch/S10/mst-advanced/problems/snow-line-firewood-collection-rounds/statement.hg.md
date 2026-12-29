Har truck trip ke liye nikaalo ki wo pahunch sakne wale saare gaon se kitne bundles leta hai.

`n` gaon aur `m` two-way sadkein hain. Sadak `i` `u[i]` aur `v[i]` ko jodti hai, khadai `w[i]`. Shuru me gaon `j` ke paas lakdi ke `a[j]` bundles hain.

Phir `q` events ek ke baad ek:

- `1 x y`: gaon `x` `y` aur bundles rakhta hai.
- `2 x y`: engine power `y` wala truck gaon `x` se shuru hota hai. Wo sirf `y` tak khadai wali sadkon par chalta hai, **har pahunch sakne wale gaon** (`x` bhi) jaata hai aur unke saare bundles le leta hai. Un gaon me `0` bachte hain.

**Type 2 ke har event ke liye truck ke liye bundles ki ginti lautao.**

Function `collectWood(n, m, q, a, u, v, w, type, x, y)` likho (Python aur C me: `collect_wood`) jo ye jawab kram se lautaye.
