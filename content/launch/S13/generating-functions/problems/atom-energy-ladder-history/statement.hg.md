**Wo `n` seconds ki histories gino jinme atom energy level `s` se shuru hokar level `e` par khatam hota hai, modulo `998244353`.** Levels `1` (sabse neeche) se `m` (sabse upar) tak hain, aur atom inse bahar nahi jaata.

Har second me **theek ek** cheez hoti hai:

- wo level `i` par **ruka** rehta hai, `a_i` alag tareekon se;
- wo level `i` se `i + 1` par **upar** jaata hai, `u_i` tareekon se (sirf `i < m`);
- wo level `i + 1` se `i` par **neeche** aata hai, `d_i` tareekon se (sirf `i < m`).

Number `0` ho to wo cheez nahi ho sakti.

**History** ye list hai ki har second me kya hua aur kis tareeke se. Beech me atom `s` aur `e` par kitni bhi baar ja sakta hai.

`countHistories(n, s, e, stay, up, down)` likho (Python aur C me: `count_histories`) jo ye ginti lautaye.
