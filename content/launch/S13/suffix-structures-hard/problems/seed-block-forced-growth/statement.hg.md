**Har seed ke liye uske final block ki length, aur kitne alag blocks (seed bhi) usi final block tak badhte hain, batao.** `s` `n` lowercase letters ki string hai. **Block** koi bhi pattern jo usme lagaataar layers me aaye.

Block do rules se badhta hai, jab tak koi na chale (kram se fark nahi):

- har jagah ke baad ek layer ho, sab jagah same type ki, to ant me jodo;
- har jagah se pehle ek layer ho, sab jagah same type ki, to shuru me jodo.

Seed `(l, r)` `s[l..r]` hai; `q` seeds hain.

`growSeeds(s, seeds)` likho (Python aur C me: `grow_seeds`) jo har seed ke dono numbers lautaye.
