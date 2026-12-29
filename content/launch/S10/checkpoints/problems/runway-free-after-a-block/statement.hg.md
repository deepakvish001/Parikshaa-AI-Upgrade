Updates ke saath batao ki flights ka ek block runway par kab khatam hota hai.

- `n` flights tay order me utarti hain. Flight `i` minute `a_i` par aati hai aur `p_i` minute runway chahiye.
- Flight tab shuru jab pahunch chuki ho **aur** pichhli khatam ho. Arrivals sorted nahi.
- `q` operations:
  - `1 i a p`: flight `i` ab `a` par aati hai aur `p` minute leti hai (badlav rehta hai).
  - `2 l r s`: sirf flights `l` se `r` utarti hain, kram me, aur runway minute `s` tak busy. **Flight `r` kab khatam hogi?** Kuch nahi badalta.

Function `runwayFree(a, p, ops)` likho (Python aur C me: `runway_free`) jo type 2 ke jawab kram me lautaye.
