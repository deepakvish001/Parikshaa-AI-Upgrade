Scan log ka sabse lamba stretch dhoondo jo zyada se zyada `k` repair visits me saaf ho jaaye. Log me har parcel ka ek character hai: scan chala to `0`, fail hua to `1`. **Stretch** lagataar parcels hain.

Ek visit zyada se zyada `m` fail scans theek karti hai, aur wo **stretch ke andar lagataar** hone chahiye, beech me koi `0` nahi. To stretch ke andar `len` failures ki run ko `len / m` visits chahiye, upar round karke. Stretch ke bahar ke failures se matlab nahi.

**Sabse lambe stretch ki length batao jise zyada se zyada `k` visits chahiye.**

Function `longestStretch(log, m, k)` likho (Python aur C me: `longest_stretch`).
