Ek lottery drum me `n` tickets hain. Ticket `i` par number `a_i` hai, aur alag tickets par same number bhi ho sakta hai. Saare tickets ek ek karke random order me nikale jaate hain: `n` tickets ka har order equally likely hai.

Announcer ghanti tab bajata hai jab abhi nikle ticket ka number pehle nikle har number se **strictly bada** ho. Pehle ticket par ghanti hamesha bajti hai.

**Ghanti kitni baar bajegi, uski expected value nikalo**, modulo `998244353`.

Jawab ek fraction `P/Q` hai. `P · Q^(-1) mod 998244353` print karo, jahan `Q^(-1)` wo number hai jise is modulus me `Q` se multiply karne par `1` milta hai.

Function `bellRings(a)` likho (Python aur C me: `bell_rings`) jo ye value lautaye.
