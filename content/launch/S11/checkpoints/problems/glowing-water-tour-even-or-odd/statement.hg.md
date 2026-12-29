Har tour ke liye print karo ki end me diver ka sabse bada glow kya ho sakta hai.

- `n` pools `m` two-way pipes se jude hain. Pipe `i` pools `u` aur `v` ko jodti hai aur uska dye code `w` hai.
- Glow `0` se shuru hota hai. Har pipe se guzarne par wo `glow XOR w` ban jaata hai. Koi bhi pipe aur pool kitni bhi baar use ho sakta hai, aur har baar glow phir badalta hai.
- `q` tours me har ek `a b p` hai: pool `a` se shuru, pool `b` par khatam, aur pipes se guzarne ki ginti `p = 0` par **even**, `p = 1` par **odd** honi chahiye.
- Bina kisi pipe wali tour allowed hai, aur `0` even hai.

Function `bestGlows(n, pipes, tours)` likho (Python aur C me: `best_glows`). **`q` sabse bade glows return karo, aur jo tour mumkin nahi uske liye `-1`.**
