Ek supply line par `n` stabiliser boxes kataar me hain. Box `i` ke teen numbers hain: `d[i]`, `lo[i]` aur `hi[i]`. Jab usme voltage `x` aata hai, box pehle `d[i]` jodta hai. Result `lo[i]` se kam ho to output `lo[i]` hai; `hi[i]` se zyada ho to output `hi[i]`; warna output wahi result hai.

Ek tester box `l` me voltage `v` daalta hai. Wo boxes `l, l+1, ..., r` se isi kram me guzarta hai.

**Har test `(l, r, v)` ke liye batao ki box `r` se kitna voltage bahar aata hai.** Boxes kabhi nahi badalte.

Function `finalVoltage(boxes, queries)` likho (Python aur C me: `final_voltage`) jo har query ka voltage usi kram me lautaye.
