Ek mine me `n` caves hain, number `1` se `n` tak, aur `m` one-way tunnels. Tunnel `i` cave `u[i]` se neeche cave `v[i]` tak jaati hai, jahan `u[i] < v[i]`, aur uski hardness `w[i]` hai. Wahi do caves kai tunnels se jude ho sakte hain.

Ek digging robot cave `1` se shuru karke neeche ek target cave tak jaata hai. Uske paas **ek dynamite** hai. Wo apne route ki **zyada se zyada ek** tunnel ko uda kar khol sakta hai. Wo tunnel phir nahi ginti. Route ki baaki saari tunnels apni hardness ke saath ginti hain.

Ek route ki **list** me uski saari gini jaane wali tunnels ki hardness hoti hai, sabse hard se sabse soft tak sorted. Do lists compare karne ke liye pehli position dekho jahan wo alag hain:

- agar dono me wahan number hai, to chhote number wali list behtar hai;
- agar ek list wahan khatm ho chuki hai, to wo chhoti list behtar hai.

Har cave ke liye robot wo route aur dynamite ka wo use leta hai jisse sabse behtar list bane.

**`q` sawaalon `(c, k)` ka jawab do: cave `c` ki sabse behtar list me `k`-th number kya hai?** Agar us list me `k` se kam numbers hain, to jawab `0` hai. Agar cave `1` se cave `c` tak pahunch nahi sakte, to jawab `-1` hai. Cave `1` ki sabse behtar list khaali hai.

Function `kthHardest(n, tunnels, questions)` likho (Python aur C me: `kth_hardest`) jo jawab order me lautaye.
