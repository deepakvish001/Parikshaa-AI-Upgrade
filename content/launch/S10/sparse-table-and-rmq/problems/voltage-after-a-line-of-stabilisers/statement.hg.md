`n` boxes ek kataar me hain. Box `i` ke teen numbers hain: `d[i]`, `lo[i]` aur `hi[i]`. Jab usme voltage `x` aata hai, box pehle `d[i]` jodta hai. Phir:

- result `lo[i]` se kam ho to output `lo[i]` hai;
- `hi[i]` se zyada ho to output `hi[i]` hai;
- warna output wahi result hai.

**Har test `(l, r, v)` ke liye batao ki box `r` se kitna voltage bahar aata hai**, jab voltage `v` box `l` me daala jaye aur boxes `l, l+1, ..., r` se isi kram me guzre. Boxes kabhi nahi badalte.

Function `finalVoltage(boxes, queries)` likho (Python aur C me: `final_voltage`) jo har query ka voltage usi kram me lautaye.
