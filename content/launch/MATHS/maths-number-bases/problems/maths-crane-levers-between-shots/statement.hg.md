Film set par ek camera crane me levers ek line me hain: lever `0`, lever `1`, lever `2` aur aage, jitne chahiye. Har lever `0` se `b - 1` tak ke ek poore number par set hota hai. Lever `i` agar `d` par ho, to wo camera ko `d × (-b)^i` centimetre khiskata hai. Yaani `b = 2` me levers `0, 1, 2, 3` ka ek step `1, -2, 4, -8` ke barabar hai. Camera ki position saare levers ka total hai.

Har poore number (positive, zero ya negative) ki levers par theek ek hi setting hoti hai. Shuru me camera `0` par hai aur har lever `0` par. Director shots ki positions kram me deta hai.

Ek **click** ek lever ko 1 upar ya neeche karta hai. **Saare shots kram se lene me total kitne clicks lagenge, ye nikalo.** Do shots ke beech har lever apne purane number se seedha naye number par jaata hai.

Function `totalClicks(b, x)` likho (Python aur C me: `total_clicks`), jahan `x` shot positions ki list hai.
