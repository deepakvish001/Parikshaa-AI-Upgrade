Ek ward apni medicine shelf ko dictionary `stock` mein rakhta hai: box ka naam aur usmein tablets ki ginti. Do kaam is dictionary ko badalte hain.

**Do functions likho. Dono ko `stock` ko hi badalna hai.**

- `remove_low(stock, limit)` har wo box hataaye jismein `limit` se **kam** tablets hain, aur hataaye gaye naamon ki sorted list return kare.
- `split_big(stock, size)` un boxes ko dekhta hai jo **call shuru hote waqt** shelf par hain, us waqt ki ginti ke saath. Jismein `size` se zyada tablets hain wo apni extra tablets (ginti minus `size`) `name + "+"` naam ke box ko deta hai. Wo box na ho to ban jaata hai. Call ke dauraan aayi tablets usi call mein dobara split nahi hoti.

Functions ke aas paas ka program likha hua hai. Har call ke baad wo usi dictionary ko aage use karta hai.
