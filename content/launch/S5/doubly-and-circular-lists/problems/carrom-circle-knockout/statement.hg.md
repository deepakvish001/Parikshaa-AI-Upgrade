Hostel ke common room me `n` players carrom board ke chaaron taraf baithe hain, seat ke kram me `1` se `n` tak numbered; player `n` player `1` ke bagal me baitha hai. Warm-up games ke baad har player ka ek score hai. Phir knockout shuru hota hai, **rounds** me:

- Round tabhi khela jaata hai jab circle me **kam se kam 3** players bache hon.
- Ek round me har wo player nikalta hai jiska score uske dono abhi ke padosiyon (baayen aur daayen circle me bacha sabse paas ka player) **dono se strictly kam** hai. Wo sab **ek saath** nikalte hain: har kisi ko un padosiyon se jaancha jaata hai jo round ki shuruaat me uske the.
- Agar kisi round me koi nahi nikalta, to knockout ruk jaata hai.

Jab koi player nikalta hai, uske dono taraf ke players padosi ban jaate hain.

**Har player ke liye wo round print karo jisme wo nikla, ya `0` agar wo aakhir tak circle me tha.** Ek input me `t` alag circles hain.

Ek function `knockoutRounds(n, score)` likho (Python aur C me: `knockout_rounds`). Circle ko ek **circular doubly linked list** me rakho (player `p` ke liye `nxt[p]` aur `prv[p]`), taaki player ko O(1) me hataya ja sake.

> **Note:** Lagbhag `n` rounds ho sakte hain. Har round har player ko jaanchna bahut dheema hai; socho ki ek round se agle tak kaun se players ka jawab badal sakta hai.
