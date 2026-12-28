Ek training bag table mein se `m` draws se bharta hai. Har draw **poore** table se ek row uthata hai, aur draws ek doosre par depend nahi karte, isliye ek row kai baar aa sakti hai. Ek draw mein row ka chance uska weight hai, saari rows ke weights ke sum se divide kiya hua.

Table bahut bada hai, isliye kinds mein diya hai: kind `i` ka matlab hai `c[i]` alag alag rows, aur unmein se **har** row ka weight `w[i]` hai.

Do numbers chahiye, dono saare possible bags par exact average:

$$D = \mathbb{E}[\text{number of rows drawn at least once}], \quad S = \mathbb{E}[\text{number of rows drawn exactly once}]$$

**`rows_seen(c, w, m)` likho.** `c` aur `w` length `g` ke 1-D float arrays hain jinme poore numbers hain, aur `m` Python ka `int` hai. `D` aur `S` return karo. Ek hi kind ki rows alag rows hain. `m` 0 ho sakta hai. Weight 0 ho sakta hai, par sabka nahi. Inputs ko mat badalna.
