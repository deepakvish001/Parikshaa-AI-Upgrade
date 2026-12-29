Offices ek tree banate hain: office `1` root hai aur baaki har office `i`, `p[i] < i` ko report karta hai. Office `i` apna code `c[i]` lagata hai; kai offices ka code ek ho sakta hai. `u` se `v` tak ki file par **raaste ka har office, dono sire samet, ek baar stamp lagata hai**, to `len` offices wale raaste par `len` stamps lagte hain.

**`q` sawaalon `u v k` me se har ek ke liye wo saare codes batao jo `len / k` se zyada stamps me aate hain.** Theek-theek milaao: `m` stamps wala code tab gina jaata hai jab `m · k > len`.

Function `crowdedCodes(n, c, p, q, u, v, k)` likho (Python aur C me: `crowded_codes`) jo har sawaal ke liye in codes ki list badhte kram me lautaye.
