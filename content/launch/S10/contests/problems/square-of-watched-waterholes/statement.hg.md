`W · W` ki expected value nikaalo, jahan `W` watched waterholes ki ginti hai.

- `n` waterholes line me hain, `1` se `n` tak. `m` patrols hain.
- Patrol `i` `l_i` se `r_i` tak ke har waterhole par nazar rakhti hai, par `p_i` percent probability se hi hoti hai, baaki se independent.
- Waterhole **watched** hai agar hone wali kam se kam ek patrol use cover kare. `W` watched ho to grant `W · W` coins hai.

**Grant ki expected value nikaalo.** Ye fraction `a / b` hai; `a · b^(-1)` modulo `998244353` print karo, jahan `b^(-1)` is modulus me `b` ka inverse hai. Yahan inverse hamesha hota hai.

Function `expectedGrant(n, patrols)` likho (Python aur C me: `expected_grant`) jo ye number lautaye.
