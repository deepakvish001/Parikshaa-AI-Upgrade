`whose_bills(old, new, alpha)` theek karo, jo symbols ek ke baad ek kitni baar aate hain, isse batata hai ki phata bill kis dukaan ne likha. Lambe bills hamesha pehli dukaan ko jaate hain, kuch chhote bhi ek doosri wajah se. Ek se zyada galti hai.

**Ise kya karna chahiye.** `old` mein har dukaan ke purane bills ki ek list, `new` mein phate bills, `alpha` > 0. Bill chhote letters aur `-` ka word hai: `V = 27` symbols. Har bill ke aage ek start mark hai, jo symbol nahi. Ek dukaan ke liye $N(a, b)$ ginta hai ki $b$, $a$ ke **theek baad** kitni baar aaya ($a$ start mark bhi ho sakta hai); bills alag-alag gine jaate hain, aakhri symbol ke baad kuch nahi.

$$P(b \mid a) = \frac{N(a, b) + \alpha}{\sum_{b'} N(a, b') + \alpha V}$$

Bill ka chance uske saare symbols par product hai, start mark ke baad wala pehla bhi. Likhne wali dukaan sabse bade chance wali.

**Har phate bill ke liye (dukaan number 0 se, us dukaan par chance ka natural log) return karo.** Best se `0.000000001` ke andar wale logs: sabse chhota dukaan number, uske logarithm ke saath.
