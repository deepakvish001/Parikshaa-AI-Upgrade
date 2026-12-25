Ek chitthi minute `T` par post office `S` me hai aur use post office `D` pahunchna hai. Minute `0` aadhi raat hai, aur har din me `1440` minutes hain.

Kul `m` mail vans hain. Har van ka ek route hai: offices ki list jahan wo kram se jaati hai (ek office ek se zyada baar aa sakta hai). Van `r` trips lagati hai. Trip number `j` (`j = 0, 1, ..., r − 1`) route ke pehle office se minute `f + j·p` par nikalti hai. Har stop se agle stop tak ka safar diye gaye minutes leta hai, aur van kisi stop par rukti nahi. Trip route ke aakhri office par khatam hoti hai.

**Chitthi ke niyam:**
- Kisi office me van par chadhne se pehle chitthi wahan **sort** honi chahiye. Ye office `S` par bhi laagu hai.
- Office `v` par sorting me `s` minute ka kaam hai. Uska sorting room har din sirf minute `o` se minute `c` tak chalta hai: minute `x` kaam ka minute hai agar `o ≤ x mod 1440 < c`. Bahar ke time me kaam rukta hai aur agle din aage badhta hai. `s = 0` ho to chitthi turant taiyaar hai, chahe room band ho.
- Sort hone ke baad chitthi us office se **sorting khatam hone ke minute par ya uske baad** nikalne wali kisi bhi trip par chadh sakti hai.
- Jo chitthi kisi office se **usi trip par baithi rehti hai**, use wahan sorting nahi chahiye.
- Wo kisi bhi stop par utar sakti hai. Kisi doosri trip par jaane ke liye (chahe usi van ki ho) use dobara sort karna padta hai. Office `D` par sorting nahi chahiye: koi trip chitthi ko wahan laaye, to wo pahunch gayi.

**Sabse pehla minute batao jab chitthi office `D` par ho sakti hai.**

Function `earliestArrival` likho (Python aur C me: `earliest_arrival`).
