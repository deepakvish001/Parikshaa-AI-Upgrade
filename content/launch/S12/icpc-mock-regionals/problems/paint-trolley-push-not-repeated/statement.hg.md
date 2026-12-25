Cycle factory ke paint shop me `n` booths ek line me hain, number `1` se `n`. Booth `i` par `a[i]` bonus points hain (negative number matlab penalty). Ek trolley booth `1` se shuru hoti hai.

Meera aur Farhan baari baari chalte hain, aur pehli baari Meera ki hai. Ek baari me painter trolley ko `d` booths **aage** push karta hai, jahan `1 ≤ d ≤ k` hai aur trolley line par hi rehti hai. Jis booth par trolley rukti hai, uske points us painter ko milte hain. Ek niyam: **`d` theek pichhle push ki length ke barabar nahi ho sakta**, jo doosre painter ne kiya tha. Pehle push par ye niyam nahi hai.

Jis painter ke paas legal push hai, use push karna hi padta hai. Jiski baari hai uske paas koi legal push na ho to game khatam. Booth `1` ke points kisi ko nahi milte.

Har painter chahta hai ki uska total **minus** doosre ka total zyada se zyada ho. **Dono best khelen to Meera ka total minus Farhan ka total batao.**

Function `bestLead(n, k, a)` likho (Python aur C me: `best_lead`).
