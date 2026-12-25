Fog delay me do captains time kaat rahe hain. Duty board par `n` badge numbers `x_1 … x_n` ek line me likhe hain. Wo sirf position `l` se position `r` tak ke numbers par khelte hain.

Dono baari-baari chaal chalte hain. Ek chaal me captain un positions ka ek number `x` aur use divide karne wala ek prime `p` chunta hai, phir aisa `k ≥ 1` chunta hai ki `p^k` bhi `x` ko divide kare, aur `x` ki jagah `x / p^k` likh deta hai. Jo chaal nahi chal sakta wo haar jaata hai. Dono perfect khelte hain.

**Har query `(l, r)` ke liye batao ki aisi kitni alag pehli chaalein hain jinse shuru karne wala captain jeet sakta hai.** Do chaalein alag hain agar position, prime ya `k` alag ho. Agar shuru karne wala jeet hi nahi sakta, to count `0` hai. Har query original numbers se shuru hoti hai.

Function `winningMoves(x, queries)` likho (Python aur C me: `winning_moves`) jo har query ka count lautaye.
