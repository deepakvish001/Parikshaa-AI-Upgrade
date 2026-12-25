Ek dukaan cooler ka ek model bechti hai aur `n` dino me har din ka price likhti hai. Wo har khareedne wale ko **price promise** deti hai.

Jo din `i` ko khareedta hai, uska ek *paid price* hota hai, shuru me `price[i]`, aur din `i` se shuru hone wala `k` din ka intezaar. Jaise hi current start ke baad `k` dino ke andar aisa din aata hai jiska price paid price se **strictly kam** ho, dukaan farak wapas karti hai. Us din ka price naya paid price ban jaata hai, aur `k` din us din se **dobara shuru** hote hain. Jab `k` din bina kisi kam price ke nikal jaate hain, promise khatam. Din `n` ke baad koi din nahi hai.

Jaise, `k = 1` aur prices `30 20 10` ho to din 1 wale ko din 2 par 10 aur din 3 par 10 aur milte hain, kul 20.

**Har din ke liye batao ki us din khareedne wale ko kul kitna refund milta hai.**

Function `refunds(k, price)` likho jo `n` totals lautaye.
