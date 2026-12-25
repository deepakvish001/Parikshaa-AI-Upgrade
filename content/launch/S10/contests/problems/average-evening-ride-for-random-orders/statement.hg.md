Ek delivery company ek aisi colony me kaam karti hai jiska map `n` jagahon ka tree hai. Jagah `1` store hai. Baaki har jagah `i` kisi pehle wali jagah `p_i` se `w_i` metre ki road se judi hai, aur road par dono taraf chal sakte hain.

Shaam ko theek `k` orders aate hain. Har order apni jagah saari `n` jagahon me se **independently aur barabar chance se** chunta hai. Kai orders ek hi jagah chun sakte hain, aur order store bhi chun sakta hai.

Rider ko saari `k` jagah pata chal jaati hain, wo store se shuru karta hai, aur un sabko aise kram me visit karta hai ki ride sabse chhoti ho. Ride aakhri delivery par khatam hoti hai. Rider wapas **nahi** aata.

**Is sabse chhoti ride ki expected lambai modulo `10^9 + 7` nikaalo.** Expected value ek fraction `P / Q` hai. `P · Q^(-1)` modulo `10^9 + 7` print karo, jahan `Q^(-1)` `Q` ka modular inverse hai.

Function `eveningRide(n, k, parent, length)` likho (Python aur C me: `evening_ride`) jo ye value lautaye.
