`n` stalls `n - 1` raaston se tree ki tarah jude hain; stall `1` gate par hai, aur har `i >= 2` ka raasta `parent[i]` tak hai, jiska number chhota hai. Stall `i` ki machine `value[i]` rupaye kamati hai. **Stalls aise chuno ki koi machine jam na ho aur kul kamaai sabse zyada ho. Aisi sab choices me sabse kam machines use karo.**

Machine **jam** hoti hai agar uske **do ya zyada** padosi stalls (raaste se jude) par bhi machine ho. Ek padosi machine chalti hai.

Function `placeMachines(n, parent, value)` likho (Python aur C me: `place_machines`) jo sabse bada total aur use paane wali sabse kam machines lautaye.
