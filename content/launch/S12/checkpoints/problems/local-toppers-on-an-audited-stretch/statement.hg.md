Ek road par `n` polling booth hain, number `1` se `n`. Booth `i` par `votes[i]` votes pade. Kisi booth ka **neighbourhood** wo saare booth hain jinka number uske number se zyada se zyada `d` alag ho.

Observer sirf booth `l` se `r` tak ka hissa audit karta hai. Hisse ke bahar ke booth bilkul nahi gine jaate. Hisse ka koi booth **local topper** hai agar uske votes neighbourhood aur hisse dono me aane wale har doosre booth se **strictly zyada** hain.

**`q` audits me se har ek ke liye local toppers gino.** Har audit alag hai.

Function `localToppers(d, votes, queries)` likho (Python aur C me: `local_toppers`). `queries` me `l, r` ke pairs hain. Har audit ki ginti order me lautao. C me ginti diye gaye array `answer` me likho.
