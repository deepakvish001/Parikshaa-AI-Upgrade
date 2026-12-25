Indore ki Ring Road me ek line me `n` stretches hain. Minute `0` par stretch `i` se har minute `f_i` gaadiyan guzarti hain. Ye number us stretch ka **flow** hai.

Road ek ke baad ek `k` localities se bani hai, har ek me `g` stretches, to `n = k · g`. Minute `0` par ek locality ke saare stretches ka flow barabar hai. Aapke function ke bahar ka code poori list pehle se bana deta hai.

Phir `q` events hote hain. Har event ka apna minute `t` hai, aur ek event se agle event tak minute kabhi ghatta nahi. Minute `t` par hua badlav usi pal se lagu hota hai.

- `1 t l r x`: police `l` se `r` tak ke stretches par **cap** lagati hai. `x` se upar ka har flow `x` ho jaata hai. Baaki flow waise hi rehte hain.
- `2 t l r v`: ek side road band hoti hai, aur `l` se `r` tak har stretch ka flow `v` badh jaata hai. Cap hamesha ka niyam nahi hai: flow ab purane cap se upar ja sakta hai.
- `3 t l r`: `l` se `r` tak ke har stretch ke liye wo gaadiyan gino jo minute `0` se minute `t` tak us par se guzri. Mayor ko in sab ka jod chahiye.

**Type 3 ke har event ka jawab do.** Flow `f` wale stretch se `d` minute me theek `f · d` gaadiyan guzarti hain.

Function `carTotals(n, flow, events)` likho (Python aur C me: `car_totals`) jo jawab kram se lautaye.
