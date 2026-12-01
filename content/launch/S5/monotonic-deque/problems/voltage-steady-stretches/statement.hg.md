Pune ke Shivaji Hostel ke warden ne main power line par ek logger lagaya hai. Wo har minute supply voltage likhta hai: `v[1], v[2], ..., v[n]` volts.

Naya computer lab sirf tab chal sakta hai jab supply shaant ho. Warden lagataar readings ke ek stretch `l..r` (jahan `l ≤ r`) ko **steady** kehte hain agar uski sabse oonchi aur sabse neechi reading me zyada se zyada `d` volts ka fark ho:

`max(v[l..r]) − min(v[l..r]) ≤ d`

Ek akeli reading hamesha steady stretch hai.

**Print karo ki kitne steady stretches hain.** Do stretches alag hain agar wo alag minute par shuru ya khatam hote hain, chahe unki readings ek jaisi dikhen.

Function `countSteady(v, d)` likho (Python aur C me: `count_steady`) jo ye ginti lautaye. `10^5` readings par lagbhag `5 · 10^9` stretches hote hain, isliye ginti ke liye 64-bit integer chahiye, aur stretches ko ek-ek karke check karna bahut dheema hai.
