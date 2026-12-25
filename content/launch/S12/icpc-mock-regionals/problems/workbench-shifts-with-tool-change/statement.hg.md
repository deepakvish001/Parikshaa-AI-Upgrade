Ek gadget `n` tasks karke banta hai. Workers ek line me ek ke baad ek khade hain, aur gadget har ek ke paas se ek baar guzarta hai. Har worker ke paas uske liye `C` seconds hain.

Task `i` me `t_i` seconds lagte hain aur tool `g_i` use hota hai. Har task ek baar, poora, ek hi worker karta hai. Worker apne tasks ek-ek karke, kisi bhi kram me karta hai. Jab kisi task ka tool **usne theek pehle jo task kiya** uske tool se alag ho, to pehle tool badalne me `s` seconds jate hain. Pehle task me koi change nahi.

`m` rules `x y` hain: task `x`, task `y` shuru hone se pehle khatam hona chahiye. To `y` usi worker ko (`x` ke baad) ya kisi baad wale worker ko milta hai.

**Saare tasks khatam karne ke liye sabse kam kitne workers chahiye, batao.**

Function `fewestWorkers(n, C, s, t, tool, rules)` likho (Python aur C me: `fewest_workers`).
