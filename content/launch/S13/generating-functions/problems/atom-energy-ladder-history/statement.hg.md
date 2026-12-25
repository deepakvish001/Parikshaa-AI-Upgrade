Ek chemist ek atom ko trap me rakhkar us par light maarta hai. Atom ke `m` energy levels hain, `1` (sabse neeche) se `m` (sabse upar) tak. Har second me atom ke saath **theek ek** cheez hoti hai:

- wo apne level `i` par **ruka** rehta hai; ye `a_i` alag tareekon se ho sakta hai;
- wo level `i` se level `i + 1` par **upar** jaata hai; ye `u_i` alag tareekon se ho sakta hai (sirf `i < m` par);
- wo level `i + 1` se level `i` par **neeche** aata hai; ye `d_i` alag tareekon se ho sakta hai (sirf `i < m` par).

Agar koi number `0` hai, to wo cheez nahi ho sakti. Atom levels `1` se `m` ke bahar kabhi nahi jaata.

`n` seconds ki **history** ye list hai ki har second me kya hua aur kis tareeke se. **Theek `n` seconds ki wo histories gino jo level `s` par shuru aur level `e` par khatam hoti hain, modulo `998244353`.** Beech me atom `s` aur `e` par kitni bhi baar jaa sakta hai.

Function `countHistories(n, s, e, stay, up, down)` likho (Python aur C me: `count_histories`) jo ye ginti lautaye.
