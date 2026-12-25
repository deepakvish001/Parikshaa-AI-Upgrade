Board ke paas `n` transformer hain. Transformer `i` se ek signal line bahar jaati hai, transformer `to[i]` tak (ye khud `i` bhi ho sakta hai).

Minute `0` par **har** transformer se ek test pulse shuru hota hai. Har minute har pulse apne transformer ki line par aage badhta hai. Pulses ek doosre ko nahi chhedte, aur ek transformer par kai pulse saath ho sakte hain.

Tumhe `q` sawaal milte hain. **Har jodi `v`, `k` ke liye batao ki minute `k` par transformer `v` par kitne pulse hain.**

Function `countPulses(n, to, vs, ks)` likho (Python aur C me: `count_pulses`) jo har sawaal ka jawab usi kram me lautaye.
