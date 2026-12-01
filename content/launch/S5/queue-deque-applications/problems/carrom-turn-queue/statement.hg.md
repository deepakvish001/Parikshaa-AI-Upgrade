Prayagraj ke ek hostel ke common room me carrom board kabhi khaali nahi hota. Baari ka intezaar karne wale players ek ghoomti line me khade hain: front wala player ek baari khelta hai aur phir peeche chala jaata hai. Players poori shaam aate-jaate bhi rehte hain. Koi line ke beech se khaane ke liye chala jaata hai, aur baad me wapas aakar naye player ki tarah peeche judta hai.

Players ke numbers hain. `q` commands hain, har line par ek:

- `J x`: player `x` line ke peeche judta hai (`x` abhi line me nahi hai).
- `L x`: player `x` line chhodta hai, wo jahan bhi khada ho (`x` abhi line me hai).
- `T`: front wala player ek baari khelta hai aur peeche jaata hai. Uska number print karo, ya `EMPTY` agar line khaali hai.
- `N`: us player ka number print karo jiski baari agli hai, ya `EMPTY` agar line khaali hai.

**Commands ko kram se chalao aur har `T` aur `N` ka jawab print karo.**

Bahut se players aur bahut se leaves ho sakte hain, isliye leave ko line me search nahi karna chahiye. Chaar functions likho: `joinPlayer(x)`, `leavePlayer(x)`, `takeTurn()` aur `nextPlayer()` (Python aur C me: `join_player`, `leave_player`, `take_turn` aur `next_player`). Line khaali ho to `takeTurn()` aur `nextPlayer()` `-1` lautate hain. Poore run par average me har command `O(1)` honi chahiye.
