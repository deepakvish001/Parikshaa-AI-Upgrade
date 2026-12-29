**Ek chitthi minute `T` par post office `S` me hai. Sabse pehla minute batao jab wo office `D` par ho sakti hai.** Minute `0` aadhi raat hai, aur har din me `1440` minutes hain.

- Kul `m` mail vans hain. Van ka route offices ki list hai jahan wo kram se jaati hai (ek office ek se zyada baar aa sakta hai).
- Van `r` trips lagati hai. Trip `j` (`j = 0, 1, ..., r − 1`) route ke pehle office se minute `f + j·p` par nikalti hai.
- Har stop se agle stop tak ka safar diye gaye minutes leta hai. Van kisi stop par rukti nahi. Trip route ke aakhri office par khatam hoti hai.
- Kisi office me van par chadhne se pehle chitthi wahan **sort** honi chahiye, office `S` par bhi.
- Office `v` par sorting me `s` minute ka kaam hai. Uska room minute `x` par tabhi chalta hai jab `o ≤ x mod 1440 < c`. Bahar ke time me kaam rukta hai aur agle din aage badhta hai.
- `s = 0` ho to chitthi turant taiyaar hai, chahe room band ho.
- Sort hui chitthi us office se **sorting khatam hone ke minute par ya uske baad** nikalne wali kisi bhi trip par chadh sakti hai.
- Jo chitthi kisi office se **usi trip par baithi rehti hai**, use wahan sorting nahi chahiye.
- Wo kisi bhi stop par utar sakti hai. Kisi doosri trip par jaane ke liye (chahe usi van ki ho) dobara sort karna padta hai.
- Office `D` par sorting nahi chahiye: koi trip chitthi ko wahan laaye, to wo pahunch gayi.

Function `earliestArrival` likho (Python aur C me: `earliest_arrival`).
