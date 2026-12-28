Ek radio quiz mein `n` haan/na wale sawaal hain. Host ke paas ek chhupa hua **rule** hai jo har sawaal ka sahi jawab batata hai, 0 ya 1. Guest rule nahi jaanti, par uske paas ek table hai jisme saare `r` mumkin rules hain, aur use har sawaal ka price pata hai. Phir wo rounds mein khelte hain:

1. Host ek sawaal `x` ka naam leta hai, koi bhi, pehle poocha hua bhi.
2. Guest 0 ya 1 jawab deti hai.
3. Host sahi jawab batata hai. Guest ka jawab galat tha to wo `price[x]` rupaye deti hai.

Host chahta hai ki wo zyada se zyada paise de. Wo uske jawab dekhta hai, har sawaal aakhri pal mein chunta hai, aur use shuru mein rule tay karna zaroori nahi: bas itna dhyan rakhna hai ki **table ki kam se kam ek row uske bataye hue har sahi jawab se mel khaaye**. Wo jitni der chahe khel sakta hai.

**`unavoidable_price(table, price)` likho.** `table` 0 aur 1 ka int64 array hai, shape `(r, n)`, har row ek rule; rows dohra sakti hain. `price` length `n` ka int64 array hai. Sabse chhota whole number `B` return karo jiske liye jawab dene ka koi tareeka ho jisme guest kul `B` rupaye se zyada kabhi na de, host kuch bhi kare. Inputs ko mat badalna.
