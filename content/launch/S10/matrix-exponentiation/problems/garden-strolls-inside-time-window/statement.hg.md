Ek shehar me `k` bagiche hain jo one-way galiyon se jude hain. `ways[i][j]` bagiche `i` se bagiche `j` jaane wali alag-alag galiyon ki ginti hai (gali bagiche se usi bagiche par bhi aa sakti hai). Koi bhi gali chalne me theek 1 minute lagta hai, aur ghoomne wala kabhi rukta nahi.

`q` sawaal hain. Har ek me `s t lo hi` hota hai: sair bagiche `s` se shuru hoti hai, kam se kam `lo` aur zyada se zyada `hi` minute chalti hai, aur bagiche `t` par khatam hoti hai.

**Har sawaal ke liye alag-alag sairon ki ginti modulo `1000000007` batao.** Do sair alag hain agar unki lambai alag ho ya kisi minute par gali alag ho. 0 minute ki sair sirf tab hoti hai jab `s = t` ho.

Function `windowWalks(ways, queries)` likho (Python aur C me: `window_walks`) jo jawab sawaalon ke kram me lautaye.
