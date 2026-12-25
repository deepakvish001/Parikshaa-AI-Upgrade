Ek metro me `n` stops aur `m` ring lines hain. Ring line `i` ke paas stops ki list `s_1, s_2, ..., s_k` hai. Uski trains `s_1` se `s_2`, phir `s_3`, aise aage jaati hain, aur `s_k` se wapas `s_1`. Wo din bhar **sirf isi direction me** chalti hain. List ke ek stop se agle stop tak ka safar ek **section** hai, to is line me `k` sections hain. List me ek stop kai baar aa sakta hai, par ek ke baad ek aane wale do stops hamesha alag hote hain.

Passengers kisi bhi stop par line badal sakte hain. Do lines same do stops ke beech chal sakti hain; phir bhi wo alag sections hain.

Metro repair ke liye sections band kar sakti hai. Line `i` ka ek section band karne ka kharch `w_i` hai. Baaki saare sections, is line ke bhi aur doosri lines ke bhi, chalte rehte hain.

Do alag stops `a` aur `b` ke liye `(a, b)` ka **price** band sections ka wo sabse chhota kul kharch hai jiske baad koi `a` se `b` tak nahi ja sakta. Agar abhi bhi koi `a` se `b` nahi ja sakta, to price `0` hai.

Tumhe `q` budgets milte hain. **Har budget `x` ke liye wo ordered pairs `(a, b)`, `a ≠ b`, gino jinka price zyada se zyada `x` hai.** Pairs `(a, b)` aur `(b, a)` alag-alag gine jaate hain.

Function `countCheapPairs(n, lines, budgets)` likho (Python aur C me: `count_cheap_pairs`) jo `q` counts lautaye.
