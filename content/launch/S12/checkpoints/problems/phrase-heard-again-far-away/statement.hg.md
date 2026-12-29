**String `s` par `q` sawaalon me se har ek (`i`, `d`) ke liye sabse badi lambai batao jo door dobara aayi hai.**

- `s` lowercase letters ki ek line hai. Positions 1 se ginte hain.
- Lambai `L` **door dobara aayi** hai agar koi position `j` ho jisme `|i - j| ≥ d` ho, aur `i` se shuru `L` letters wahi hon jo `j` se shuru `L` letters hain.
- Dono tukde poori tarah `s` ke andar hone chahiye. Dono tukde overlap kar sakte hain.

Function `farEchoes(s, queries)` likho (Python aur C me: `far_echoes`) jo har sawaal ki lambai usi kram me lautaye.
