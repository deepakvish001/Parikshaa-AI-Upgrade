Ek line me `n` waterholes hain, number `1` se `n`. Rangers ne `m` patrols plan ki hain. Patrol `i` waterhole `l_i` se `r_i` tak sab par nazar rakhti hai, par wo sach me sirf `p_i` percent probability se hoti hai. Patrols ek doosre se independent hoti ya cancel hoti hain.

Waterhole **watched** hai agar kam se kam ek hone wali patrol use cover kare. Agar `W` waterholes watched hain, to reserve ko `W · W` coins ka grant milta hai.

**Grant ki expected value nikaalo.** Ye ek fraction `a / b` hai; `a · b^(-1)` modulo `998244353` print karo, jahan `b^(-1)` is modulus me `b` ka inverse hai. Yahan inverse hamesha hota hai.

Function `expectedGrant(n, patrols)` likho (Python aur C me: `expected_grant`) jo ye number lautaye.
