`n` players hain; player `i` ke `r[i]` runs aur fitness `f[i]` hai. **Kam se kam 1 aur zyada se zyada `k`** players ki squad chuno. Squad utni hi fit hai jitna uska sabse kam fit player:

`strength = (sum of the runs of the squad) × (smallest fitness in the squad)`

**Har trial ke liye kisi bhi squad ki sabse badi strength print karo.** `k`, `n` se bada ho sakta hai, aur same fitness wale players ek squad me ho sakte hain.

`t` trials hain. Ek trial ke liye `strongestSquad(r, f, k)` function likho (Python aur C me: `strongest_squad`). `10^5` tak players me har squad try karna, ya har sabse kam fit choice ke liye dobara sort karna, bahut slow hai. Strength `10^17` tak ja sakti hai: 64-bit integers use karo (JavaScript me product ke liye `BigInt`).
