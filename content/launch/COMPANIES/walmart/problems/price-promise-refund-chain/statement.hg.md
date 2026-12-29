Ek dukaan `n` dino me har din cooler ka price likhti hai. **Har din ke liye batao ki us din khareedne wale ko kul kitna refund milta hai.**

- Din `i` ke khareedaar ka *paid price* shuru me `price[i]` hai, aur din `i` se `k` din ka intezaar shuru hota hai.
- Current start ke baad `k` dino ke andar jaise hi paid price se **strictly kam** price wala din aaye, dukaan farak wapas karti hai. Us din ka price naya paid price banta hai, aur `k` din us din se **dobara shuru** hote hain.
- `k` din bina kam price ke nikal jaayein to promise khatam.
- Din `n` ke baad koi din nahi.

Jaise, `k = 1` aur prices `30 20 10` ho to din 1 wale ko din 2 par 10 aur din 3 par 10 aur milte hain, kul 20.

Function `refunds(k, price)` likho jo `n` totals lautaye.
