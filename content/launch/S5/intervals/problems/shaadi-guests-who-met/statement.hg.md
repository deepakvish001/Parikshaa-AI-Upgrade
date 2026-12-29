Shaadi ka har guest minute `a` se minute `b` tak hall me tha. Kitne guest pairs mile, wo gino, aur sabse zyada logon se milne wala guest nikaalo.

Guest minute `a` ke dauraan wahan hai aur jis pal minute `b` shuru hota hai, ja chuka hai. Do guests **milte** hain agar ek hi pal hall me hon: `[a, b)` aur `[c, d)` theek tab milte hain jab `a < d` aur `c < b`. Ek minute `50` par jaaye aur doosra minute `50` par aaye, to ye milna **nahi** hai.

Guests register ke order me `1` se numbered hain.

**Milne wale pairs ki ginti print karo. Phir wo guest jo sabse zyada doosre guests se mila, aur kitno se mila.** Barabari ho to sabse chhota guest number print karo.

`meetings(stays)` function likho jo ye teen numbers lautaaye. `8 · 10^4` guests ke saath pairs ki ginti `2^31` paar kar sakti hai, isliye 64-bit integers use karo. Guests ka har joda check karna bahut slow hai.
