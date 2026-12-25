Ek office `n` groups me bata hai. Group `1` poora office hai. Baaki har group `i` seedha ek bade group `parent[i]` ke andar hota hai. Koi group kisi insaan ko **contain** karta hai agar us insaan ka apna group wahi group hai, ya uske andar kisi bhi depth par hai.

Har meeting request me `k` bulaye gaye logon ke apne groups likhe hote hain. Meeting ek group ke naam par book hoti hai, aur us group me in logon me se **kam se kam `k - 1`** hone chahiye. Ek insaan bahar reh sakta hai aur guest ban kar aa sakta hai.

**Har request ke liye sabse deep group print karo jo use host kar sakta hai.** Group ki depth us se group `1` tak ke steps ki ginti hai. Agar sabse badi depth wale do groups host kar sakte hain, to chhota number lo. Do logon ka apna group same ho sakta hai.

Function `homeGroups(n, parent, teams)` likho (Python aur C me: `home_groups`) jo har request ke liye ek group lautaye.
