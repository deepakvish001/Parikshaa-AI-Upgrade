Mandi me trading teams ke beech contest hota hai. Team ka score uske **confirmed** deals ki ginti hai, aur uski **penalty** un deals par judne wale minutes ka sum hai. Team X, team Y se upar hai agar X ke deals zyada hain, ya utne hi deals chhoti penalty ke saath. Tumhari rank hai 1 plus tumse upar wale rivals.

Aakhri ghante me board freeze ho jaata hai. Tumhara score final hai: `s` deals aur penalty `p`. Rival `i` ke board par `solved[i]` deals aur penalty `pen[i]` dikh rahe the, aur uske kuch **pending** deals bhi hain. Pending deal confirm ho to rival ko 1 deal aur milta hai, aur us deal par likha number uski penalty me judta hai. Reject ho to kuch nahi badalta.

Auctioneer announce karta hai ki **saare pending deals me se zyada se zyada `k`** confirm hue hain.

**Batao tumhari team ki sabse kharab rank kya ho sakti hai.**

Function `worstRank(s, p, k, solved, pen, pending)` likho (Python aur C me: `worst_rank`) jo ye rank lautaye. `pending[i]` me rival `i` ke pending deals ke numbers hain. C me ye lists ek array `add` me aati hain, rival `i` ke liye `start[i]` se `start[i+1]` tak.
