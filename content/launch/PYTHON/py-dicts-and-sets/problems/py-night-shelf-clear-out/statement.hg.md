Dictionary `stock` (box ka naam se tablets ki ginti) wali medicine shelf me boxes hatao aur split karo.

**Do functions likho. Dono ko `stock` ko hi badalna hai.**

- `remove_low(stock, limit)` har wo box hataye jisme `limit` se **kam** tablets hain, aur hataye gaye naamon ki sorted list return kare.
- `split_big(stock, size)` un boxes ko dekhta hai jo **call shuru hote waqt** shelf par hain, us waqt ki ginti ke saath. Jisme `size` se zyada tablets hain wo apni extra tablets (ginti minus `size`) `name + "+"` naam ke box ko deta hai. Wo box na ho to ban jaata hai. Call ke dauraan aayi tablets usi call me dobara split nahi hoti.

Functions ke aas paas ka program har call ke baad usi dictionary ko aage use karta hai.
