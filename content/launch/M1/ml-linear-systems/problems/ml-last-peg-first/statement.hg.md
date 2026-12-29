Sirf diagonal aur usse upar ki entries use karke $U X = B$ solve karo.

`n` strings aur `n` pegs hain, 0 se numbered. Peg $j$ ghumane par uski apni string aur usse **pehle** wali kuch strings hilti hain, baad wali kabhi nahi.

`U` `n × n` hai. $j \ge i$ ke liye $U_{ij}$ batata hai ki peg $j$ ek poora chakkar ghume to string $i$ kitna hilti hai. Diagonal ke **neeche** ($j < i$) ki entries purane notes hain: unhe ignore karo.

`k` tunes hain. `B` ka column $c$ batata hai ki tune $c$ ke liye har string ko kitna hilna hai. $X_{jc}$ tune $c$ ke liye peg $j$ ka ghumav ho to har string $i$ ke liye

$$\sum_{j=i}^{n-1} U_{ij} \cdot X_{jc} = B_{ic}$$

**`peg_turns(U, B)` likho.** `U` `n × n` float array hai aur `B` `n × k` float array.

**`n × k` array `X` return karo.** Ghumav negative ya fraction ho sakta hai. Har tune usi chhede na gaye instrument se shuru hoti hai.

Ready NumPy calls allowed hain, par unhe purane notes ke baare me kuch nahi pata. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
