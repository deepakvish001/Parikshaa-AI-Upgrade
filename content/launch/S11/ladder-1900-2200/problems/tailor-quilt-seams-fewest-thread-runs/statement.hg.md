Seams `n` points ko jodti hain aur ek **tree** banati hain: kisi bhi do points ke beech seams se theek ek raasta hai. Point `i` (`i ≥ 2`) ko point `p[i]` se jodne wali seam `w[i]` centimetre lambi hai. **Saari seams silne ke liye kam se kam kitne dhaage chahiye, batao.**

- Har seam **theek ek baar** silni hai.
- Ek dhaaga ek path silta hai: seams ki ek chain, ek ke baad ek, jo kisi point par do baar nahi jaati.
- Dhaaga `S` centimetre ka hai, to uske path ki seams ka jod zyada se zyada `S` ho sakta hai.
- Path kisi seam ke beech me nahi ruk sakta.
- Alag dhaage ek point par cross kar sakte hain.

Function `minThreads(n, S, p, w)` likho (Python aur C me: `min_threads`) jo ye number lautaye.
