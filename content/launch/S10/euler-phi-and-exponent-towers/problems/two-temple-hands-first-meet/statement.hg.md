Do clock ki suiyan saath jump karti hain. Wo pehla tick nikaalo jiske baad dono same mark par hon.

- Har clock par `m` marks hain, `0` se `m - 1`, aur har sui mark `1 mod m` se shuru hoti hai.
- Har tick par pehli sui `x` se `(x · a) mod m` par, aur doosri `y` se `(y · b) mod m` par jaati hai.

**Wo pehla tick `t ≥ 1` batao jiske baad dono suiyan same mark par hon**, ya `-1` agar aisa kabhi nahi hota.

Function `firstMeet(m, a, b)` likho (Python aur C me: `first_meet`) jo ye tick lautaye. Har clock pair ke liye ye ek baar call hota hai.
