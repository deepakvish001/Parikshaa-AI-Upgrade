**Dono best khelen to Meera ka total minus Farhan ka total batao.**

- `n` booths ek line me hain, number `1` se `n`. Booth `i` par `a[i]` bonus points hain (negative number matlab penalty). Ek trolley booth `1` se shuru hoti hai.
- Meera aur Farhan baari baari chalte hain, aur pehli baari Meera ki hai.
- Ek baari me player trolley ko `d` booths **aage** push karta hai, jahan `1 ≤ d ≤ k` hai aur trolley line par hi rehti hai.
- Jis booth par trolley rukti hai, uske points us player ko milte hain.
- **`d` theek pichhle push ki length ke barabar nahi ho sakta**, jo doosre player ne kiya tha. Pehle push par ye niyam nahi hai.
- Jis player ke paas legal push hai, use push karna hi padta hai. Jiski baari hai uske paas koi legal push na ho to game khatam.
- Booth `1` ke points kisi ko nahi milte.
- Har player chahta hai ki uska total **minus** doosre ka total zyada se zyada ho.

Function `bestLead(n, k, a)` likho (Python aur C me: `best_lead`).
