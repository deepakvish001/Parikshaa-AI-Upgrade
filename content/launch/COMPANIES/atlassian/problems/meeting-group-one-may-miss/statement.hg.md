Har request ke liye wo sabse gehra group dhoondo jisme bulaye gaye sab log hon, shayad ek ko chhod kar. `n` groups hain. Group `1` poora office hai, aur baaki har group `i` seedha group `parent[i]` ke andar hai. Group kisi insaan ko **contain** karta hai agar uska apna group wahi hai, ya uske andar kisi bhi depth par hai.

Request me `k` bulaye gaye logon ke apne groups hote hain. Chune gaye group me in me se **kam se kam `k - 1`** hone chahiye.

**Har request ke liye sabse deep group print karo jo use host kar sakta hai.** Group ki depth us se group `1` tak ke steps ki ginti hai. Sabse badi depth wale do groups host kar sakte hon to chhota number lo. Do logon ka apna group same ho sakta hai.

Function `homeGroups(n, parent, teams)` likho (Python aur C me: `home_groups`) jo har request ke liye ek group lautaye.
