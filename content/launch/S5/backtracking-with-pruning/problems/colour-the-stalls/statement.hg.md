Stalls ki row ko rangne ke saare tareeke list karo jisme do padosi stalls ka rang kabhi same na ho.

- `n` stalls hain, left se `0` se `n − 1` tak numbered.
- `c` rang hain, har ek ek capital letter (jaise `R` ya `Y`), ek chune hue order me diye gaye.
- Kuch stalls **pre-coloured** hain aur apna rang rakhte hain. Khaali stalls `?` se dikhte hain.

Jo stalls padosi nahi, unka rang same ho sakta hai. Pehle stall `0` rango, phir `1`, aur aise hi. Khaali stall par rang **diye gaye order** me try karo, alphabet order me nahi.

Jaise rang `G R` aur 3 khaali stalls par 2 colourings hain:

1. `GRG`
2. `RGR`

`?R?` me stall `0` `R` nahi ho sakta, to sirf `GRG` bachta hai.

**Har colouring isi order me, har line me ek, `n` letters ki string ke roop me print karo. Phir colourings ki ginti print karo.** Koi possible na ho to sirf `0` print karo.

Recursive function `paintFrom(pos, colours, pattern, cur, lines)` likho (Python aur C me: `paint_from`; exact parameters starter me hain). `cur` me stalls `0` se `pos − 1` ke rang hain. Stall `pos` par har allowed rang order me try karo, aur stall `pos − 1` wale rang ko **turant chhodo**. Warna use `cur` me daalo, `pos + 1` ke liye call karo, phir nikaalo. Saare stalls rang jaayein to `cur` ko `lines` me daalo. Listed colourings ki ginti lautao.
