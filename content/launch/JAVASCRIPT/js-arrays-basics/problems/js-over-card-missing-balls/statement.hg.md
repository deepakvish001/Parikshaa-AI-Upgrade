**`overCard(card)` likho.** Ye balls ke ek plain object se theek `card.length` elements ka asli array banakar return karta hai.

Object aisa dikhta hai `{length: 4, "0": 6, "2": 0}`: `length` balls ki ginti hai, aur key ball ki position hai, `0` se gini hui. Jo ball record nahi hui, uski **koi key hi nahi** hoti.

Element `i` wo runs hain jo key `i` mein rakhe hain, aur wo key na ho to string `"-"`. Record kiya hua `0` `0` hi rehta hai.

Tumhare function ke aas paas ka program `card` banata hai, phir tumhare array ki length aur uske elements print karta hai.
