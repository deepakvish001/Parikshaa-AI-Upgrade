Queue **parchiyon** ki hai. Har parchi ek group ki hoti hai aur us par `k` naam ki lines hain. Logon ko aane ke kram me `1, 2, 3, ...` number milte hain. **Har `S` ke liye jise serve kiya uska number print karo, ya koi wait na kare to `-1`.**

- `J g`: group `g` ka agla insaan aata hai. Group `g` ki **sabse nayi** parchi dekho. Wo **abhi line me ho** aur us par **koi naam line khaali ho**, to wo us par naam likhta hai aur parchi apni jagah rehti hai. Warna group `g` ki nayi parchi line ke **peeche** lagti hai.
- `S`: **aage wali** parchi se ek insaan serve karo: jinhe abhi nahi mila unme jisne sabse pehle likha. Koi wait na kare to kuch nahi.

Parchi par likhe sabko serve hote hi parchi line se hat jaati hai. Serve hone ke baad bhi naam line bhari rehti hai, to ek parchi par kul zyada se zyada `k` naam.

Class `SlipLine` likho jisme `join(g)` aur `serve()` hon.
