`n` pahadi gaon `n - 1` tunnels se jude hain, aur kisi bhi do gaon ke beech theek ek raasta hai. Tunnel `i` gaon `u[i]` aur `v[i]` ko jodta hai, aur use khula rakhne ka kharcha `w[i]` saalana hai.

Ek naya gaon judna chahta hai. Surveyor `q` **alag alag** offers laata hai. Offer `j` me `k[j]` possible naye tunnels hain: har ek naye gaon se kisi purane gaon `a` tak jaata hai aur uska kharcha `c` saalana hai.

Ek offer ke liye zila purane tunnels aur us offer ke tunnels me se koi bhi set khula rakh sakta hai. Saare `n` gaon **aur naya gaon** jude hone chahiye. Behtar raasta ho to purane tunnel band kiye ja sakte hain.

**Har offer ke liye sabse kam total saalana kharcha batao.** Offers ek doosre par asar nahi karte: har offer purane `n - 1` tunnels se dobara shuru hota hai.

Function `joinCosts(n, q, u, v, w, k, a, c)` likho (Python aur C me: `join_costs`) jo `q` jawab lautaye. Lists `a` aur `c` me saare offers ke naye tunnels ek ke baad ek hain: pehli `k[0]` entries offer 1 ki, agli `k[1]` offer 2 ki, aur aise hi aage.
