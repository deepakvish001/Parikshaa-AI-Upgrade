Scorer ka tablet innings ki balls ek plain object mein bhejta hai, array mein nahi. Wo aisa dikhta hai `{length: 4, "0": 6, "2": 0}`: `length` balls ki ginti hai, aur key ball ki position hai, `0` se gini hui. Jo ball scorer ne record nahi ki, uski **koi key hi nahi** hoti.

**`overCard(card)` likho.** Ye theek `card.length` elements ka ek asli array return karta hai. Element `i` wo runs hain jo key `i` mein rakhe hain, aur wo key na ho to string `"-"`. Record kiya hua `0` `0` hi rehta hai.

Aapke function ke aas paas ka program `card` banata hai, phir aapke array ki length aur uske elements print karta hai.
