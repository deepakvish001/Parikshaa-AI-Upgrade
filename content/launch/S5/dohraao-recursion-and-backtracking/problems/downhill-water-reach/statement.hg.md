Tanks ke tree me, jab paani sirf neeche behta hai, har tank kitne tanks bhar sakta hai, nikaalo.

`n` tanks `1` se `n` tak **sabse oonche se sabse neeche** numbered hain, to bada number neeche hai. Ek **main tank** hai; har doosre tank `v` ko tree me upar wala **parent** `p_v` paani deta hai. Paani tank `v` se child `c` tak **tabhi** jaata hai jab `c > v`, parent ki taraf kabhi nahi.

`v` ki **reach** un tanks ki ginti hai jinhe paani milta hai jab sirf `v` me daalein, `v` samet.

**Sabse badi reach aur saare `n` tanks ki reaches ka jod print karo.**

`waterReach(parent)` likho (Python aur C me: `water_reach`) jo dono lautaye.

Tree `10^5` tanks ki ek chain ho sakta hai, jo kai languages me seedhi recursion ke liye bahut gehra hai. Jod `5000050000` tak ja sakta hai: 64-bit integer use karo (C++ aur C me `long long`, Java me `long`).
