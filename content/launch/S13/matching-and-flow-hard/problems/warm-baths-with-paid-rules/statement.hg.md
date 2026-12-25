Ek laboratory me `n` water baths hain. Bath `i` ka temperature abhi `a_i` hai. Aaj ke crystals daalne se pehle chemist temperatures badal sakta hai. Bath `i` ko garam karne me har degree ke `u_i` coins lagte hain, aur thanda karne me har degree ke `d_i` coins. Naye temperatures whole numbers hone chahiye. Wo jitne kam ya zyada chaaho ho sakte hain, zero se neeche bhi.

`m` rules hain. Rule `(i, j, c, p)` kehta hai ki bath `i`, bath `j` se zyada se zyada `c` degree garam ho. Yaani naye temperatures `x` ke liye `x_i - x_j ≤ c` hona chahiye. Number `c` negative bhi ho sakta hai: tab bath `i` ko bath `j` se kam se kam `-c` degree thanda hona chahiye. Rule tod sakte ho, par tab chemist `c` se upar ki har degree ke `p` coins deta hai.

**Sabse kam total cost nikaalo**: baths badalne ka kharcha aur toote rules ka payment milakar.

Function `cheapestSetting(a, u, d, rules)` likho (Python aur C me: `cheapest_setting`) jo ye cost lautaye.
