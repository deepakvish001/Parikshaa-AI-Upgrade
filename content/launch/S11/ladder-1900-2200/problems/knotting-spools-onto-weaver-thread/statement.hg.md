`n` spools ek line me rakhe hain, aur spool `i` par `spool[i]` metre dhaaga hai. `q` sawaalon `(l, r, x)` me se har ek me tum `x` metre ke dhaage se shuru karte ho. **Poore spools baandh kar dhaaga zyada se zyada kitna lamba ho sakta hai, wo batao.**

- Spool tabhi bandh sakta hai jab wo **us waqt ke dhaage se lamba na ho**.
- Baandhne ke baad dhaaga us spool ki length jitna lamba ho jaata hai.
- Spools kisi bhi order me le sakte hain, aur har spool ek baar use hota hai.
- Sirf spools `l..r` use ho sakte hain, aur har sawaal ke liye saare spools dobara naye hote hain.

Function `threadLengths(n, spool, questions)` likho (Python aur C me: `thread_lengths`) jo har sawaal ke liye ek length lautaye.
