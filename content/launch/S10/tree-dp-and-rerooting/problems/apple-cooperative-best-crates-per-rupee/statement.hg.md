Ek pahaad par `n` seb wale gaon hain. Har `i ≥ 2` ke liye ek sadak gaon `i` ko ek purane gaon `par[i]` se jodti hai, jiska number chhota hai. To kisi bhi do gaon ke beech theek ek raasta hai.

Kuch gaon milkar ek **cooperative** banayenge. Member gaon **connected** hone chahiye: kisi bhi member se kisi bhi member tak sirf members ke beech wali sadkon se ja sako. Kam se kam ek gaon ko judna hai.

- Member gaon `i` roz `crates[i]` crate seb laata hai.
- Use chalane ka kharcha roz `staff[i]` rupaye hai.
- Do members ke beech ki har sadak khuli rakhni padti hai. `par[i]` se `i` wali sadak ka roz ka kharcha `road[i]` rupaye hai.
- Cooperative ek fixed licence fee `fee` rupaye roz deti hai, chahe size kuch bhi ho.

**Har rupaye par zyada se zyada kitne crate mil sakte hain**, yaani total crates bhaag total roz ka kharcha. Jawab lowest terms me fraction `p q` ki tarah do. Agar har gaon 0 crate laata hai, to jawab `0 1` hai.

Function `bestCooperative(n, fee, crates, staff, par, road)` likho (Python aur C me: `best_cooperative`) jo `p` aur `q` lautaye.
