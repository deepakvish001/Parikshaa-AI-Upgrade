Jorhat ke paas ek chai bagan me ek roller aur ek bhatti hai. Pattiyon ka har batch teen kaam se guzarta hai:

1. **roller** us par `a_i` minute kaam karta hai;
2. wo tray par kam se kam `r_i` minute **aaram** karta hai; ek saath kitne bhi batches aaram kar sakte hain;
3. **bhatti** use `b_i` minute sukhati hai.

Roller aur bhatti dono ek baar me ek hi batch par kaam karte hain aur batch ke beech me kabhi nahi rukte. Trays ek line me rakhi hain, isliye **bhatti ko batches usi kram me lene hain jis kram me roller ne liye the**. Wo kram manager chunta hai. Kaam minute `0` par shuru hota hai.

Din ki list pehle khaali hai. Phir `q` badlav aate hain. Har badlav ek batch ka number hai: agar wo list me nahi hai to jud jaata hai; agar list me hai to hat jaata hai.

**Har badlav ke baad wo sabse pehla minute batao jab bhatti list ke saare batches khatam kar sakti hai**, us list ke sabse achhe kram ke saath.

Function `ovenTimes(n, a, r, b, changes)` likho (Python aur C me: `oven_times`) jo `q` jawab lautaye.
