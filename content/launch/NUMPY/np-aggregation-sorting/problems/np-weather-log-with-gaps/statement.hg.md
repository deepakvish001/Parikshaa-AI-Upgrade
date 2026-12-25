Ek district mein `h` weather stations hain. `d` din tak har station dopahar ka temperature likhta hai, par kabhi sensor fail hota hai aur `x` likh deta hai. Log ek table hai jisme har din ki ek row aur har station ka ek column hai. Program har `x` ko `NaN` bana deta hai.

**`summarise(temps)` likho.** `temps` shape `(d, h)` ka float NumPy array hai. Do cheezein return karo.

1. Har station ke liye order mein ek tuple `(count, mean, hottest)` wali list: asli readings ki ginti, unka mean, aur sabse badi reading ka din (`1` se). Kai dinon mein wahi ho to sabse pehla lo. Bina reading wale station ka `(0, 0.0, 0)` hota hai.
2. Wo din (`1` se) jiska **us din maujood readings ka average** sabse bada hai. Bina reading wale din chhod do; tie par sabse pehla din. Agar poora log khaali ho, to ye `0` hai.
