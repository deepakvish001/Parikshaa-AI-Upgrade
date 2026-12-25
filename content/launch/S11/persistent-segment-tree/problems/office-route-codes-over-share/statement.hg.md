Ek state ke record offices ek tree banate hain. Office `1` State Archive hai. Baaki har office `i` ek office `p[i]` ko report karta hai, `p[i] < i`. Har office `i` files par apna code `c[i]` lagata hai, aur kai offices ka code ek ho sakta hai.

Office `u` se office `v` bheji gayi file tree ke ekmatra raaste se jaati hai aur **raaste ka har office, dono sire samet, ek baar stamp lagata hai**. To `len` offices wale raaste par `len` stamps lagte hain.

Tumse `q` alag sawaal `u v k` pooche jaate hain.

**Har sawaal ke liye wo saare codes batao jo `len / k` se zyada stamps me aate hain.** Theek-theek milaao: `m` stamps wala code tab gina jaata hai jab `m · k > len`.

Function `crowdedCodes(n, c, p, q, u, v, k)` likho (Python aur C me: `crowded_codes`) jo har sawaal ke liye in codes ki list badhte kram me lautaye.
