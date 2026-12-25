Ek mela me `n` stalls hain jo `n - 1` raaston se jude hain, taaki kisi bhi do stalls ke beech theek ek hi raasta ho. Stall `1` gate par hai. Har `i >= 2` ke liye stall `i` ka raasta stall `parent[i]` tak hai, jiska number chhota hai.

Tum kisi bhi stalls ke set par card machine laga sakte ho. Stall `i` ki machine `value[i]` rupaye kamati hai. Raaste se jude do stalls padosi hain. Machine **jam** ho jaati hai agar uske **do ya zyada** padosi stalls par bhi machine ho. Ek padosi machine chalti hai.

**Stalls aise chuno ki koi machine jam na ho aur kul kamaai sabse zyada ho. Aisi sabhi choices me se sabse kam machines use karo.**

Function `placeMachines(n, parent, value)` likho (Python aur C me: `place_machines`) jo sabse bada total aur usse paane wali sabse kam machines ki ginti lautaye.
