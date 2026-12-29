Tokens `1, 2, ..., n` numbered hain. Ek **tareeka** theek `k` **alag** tokens ka chunaav hai jinke numbers ka jod theek `S` ho, **badhte** order me likha hua.

Tareekon ka order dictionary ke words jaisa hai: chhota pehla number pehle; wo barabar ho to chhota doosra number, aur aage isi tarah. `n = 6`, `k = 3`, `S = 10` ke saare tareeke `1 3 6`, `1 4 5`, `2 3 5` hain.

Tumhe `t` sawaal milte hain. **Har ek ke liye `c` print karo, jo `m` hai ya saare tareekon ki ginti agar wo chhoti ho. Phir dictionary order me pehle `c` tareeke, ek line me ek.** Koi tareeka na ho to sirf `0`.

`firstWays(n, k, S, m)` function likho (Python aur C me: `first_ways`) jo pehle tareeke lautaaye. `n = 60` aur `k = 30` par tokens ke `10^17` se zyada groups hain, isliye search ko har wo branch rokni hogi jo `S` tak pahunch hi nahi sakti, sirf wo nahi jo `S` se aage nikal gayi.
