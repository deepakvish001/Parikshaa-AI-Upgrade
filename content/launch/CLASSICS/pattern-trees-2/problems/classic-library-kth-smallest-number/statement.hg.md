Gaon ki ek library apni shelf par rakhi kitaabon ka register rakhti hai. Har kitaab ka number `1` se `100000` tak hai. Shuru me register khaali hai. Phir ek ke baad ek `q` lines ka kaam aata hai:

- `+ x`: kitaab `x` shelf par rakhi jaati hai. Agar wo pehle se hai, to kuch nahi badalta.
- `- x`: kitaab `x` hata di jaati hai. Agar wo hai hi nahi, to kuch nahi badalta.
- `? k`: librarian **abhi shelf par k-th sabse chhota book number** poochta hai. `k = 1` matlab sabse chhota.

**Har sawaal ka jawab do. Agar shelf par k se kam kitaabein hain, to jawab -1 hai.**

Function `runRegister(q, kind, num)` likho (Python aur C me: `run_register`) jo `?` lines ke jawab kram se lautaye.
