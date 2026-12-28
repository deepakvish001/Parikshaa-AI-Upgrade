Ek bank bahut lambi loan file par trees ugata hai. Time bachane ke liye har feature `0` se `B - 1` tak ke **bin** number ke roop mein rakha jaata hai. Tree ke ek node ke liye bank ek table rakhta hai: `table[f, b]` mein node ke un loans ke teen sums hain jinka feature `f` bin `b` mein hai:

- slopes $g$ ka sum,
- bends $h$ ka sum,
- loans ki ginti.

Ek node abhi do children mein kata hai. Uski table abhi bhi memory mein hai. Loans padhna dheema kaam hai, isliye sirf **chhote child** ke loans padhe gaye hain: `bins` ka shape `(m, d)`, har loan ki ek row aur har feature ka ek column, aur unki slopes `g` aur bends `h`, dono ki length `m`. Node ke baaki saare loans **bade child** mein hain, aur unhe koi nahi padhega.

Har child ka agla sabse achha cut dhoondho. Cut `(f, b)` loan ko left bhejta hai jab uske feature `f` ka bin `<= b` ho, `b` `0` se `B - 2` tak. $G$ aur $H$ child ke slopes aur bends ke sums hain, L aur R dono taraf ke liye hain, aur $\lambda$ number `lam` hai; tab gain hai

$$\text{gain} = \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{G^2}{H + \lambda}$$

**`two_best_cuts(table, bins, g, h, lam, low)` likho.** `table` ka shape `(d, B, 3)` hai. Do tuples `(gain, f, b)` return karo, pehle chhote child ka, phir bade ka.

- Cut tabhi chalega jab dono taraf kam se kam `low` loans jaayein.
- Sabse bade gain se `1e-9` se kam farq wale gains barabar maane jaate hain: sabse chhota `f` lo, phir sabse chhota `b`.
- Agar kisi allowed cut ka gain `1e-9` se upar nahi hai, to us child ke liye `(0, -1, -1)` return karo.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
