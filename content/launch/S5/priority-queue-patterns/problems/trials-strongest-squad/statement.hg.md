Kanpur ki district cricket academy apni nayi batting squad ke liye trials karti hai. Coach Saxena ke paas `n` players hain. Player `i` ne trial matches me `r[i]` runs banaye aur yo-yo test se uska fitness score `f[i]` hai.

Coach **kam se kam 1 aur zyada se zyada `k`** players ki squad chunte hain. Wo squad ko aise rate karte hain: squad utni hi fit hai jitna uska **sabse kam fit** player, to

`strength = (sum of the runs of the squad) × (smallest fitness in the squad)`.

**Har trial ke liye 1 se `k` players ki kisi bhi squad ki sabse badi strength print karo.**

Squad me `k` se kam players ho sakte hain, aur `k` `n` se bada bhi ho sakta hai. Barabar fitness wale players ek hi squad me ho sakte hain.

Kul `t` trials (test cases) hain. Function `strongestSquad(r, f, k)` likho (Python aur C me: `strongest_squad`) jo ek trial ka jawab lautaye. `10^5` tak players ke saath, har squad aazmana, ya sabse kam fit player ke har chunaav par dobara sort karna, bahut dheema hai. Strength `10^17` tak ja sakti hai: 64-bit integers lo (aur JavaScript me product ke liye `BigInt`).
