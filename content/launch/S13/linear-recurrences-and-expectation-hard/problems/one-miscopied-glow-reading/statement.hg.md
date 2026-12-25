Ek crystal andhere me chamakta hai, aur har ghante ek chemist uski chamak likhti hai, `0` se `998244352` tak ka number. Usne `6k` readings `g[1], ..., g[6k]` likhin.

Sachchi readings ek chhupe niyam par chalti hain. Ek number `r` hai, `1 ≤ r ≤ k`, aur weights `c1, ..., cr` hain, `cr ≠ 0`, aise ki har `n > r` ke liye

`g[n] = (c1 · g[n-1] + c2 · g[n-2] + ... + cr · g[n-r]) mod 998244353`.

`r` ya weights kisi ko yaad nahi; sirf seema `k` pata hai.

Uske assistant ne readings nayi notebook me copy ki, aur purani kho gayi. Usne **zyada se zyada ek** reading galat copy ki, `0` se `998244352` tak ke kisi doosre number ki tarah.

**Galat reading ki jagah aur uski sachchi value batao.** Ye dikhaya ja sakta hai ki `6k` readings ho to ek hi jawab mumkin hai. Agar copy ki hui readings pehle se aise kisi niyam par chalti hain, to kuch galat nahi hai.

Function `findMistake(k, readings)` likho (Python aur C me: `find_mistake`) jo jagah aur sachchi value lautaye, aur kuch galat na ho to jagah `0`.
