**`FixedWindow`, `SlidingLog`, `TokenBucket` aur `RateLimiter` classes likho**, jo tay karti hain ki client ki request andar jaayegi ya nahi.

Do interface diye hue hain. `Rule` mein `newMeter()` hai: wo ek client ke liye naya `Meter` return karta hai. `Meter` mein `tryTake(now)` hai: request andar jaaye to use ginta hai aur true deta hai, warna false. **Mana ki gayi request kabhi nahi gini jaati.** Time poore seconds mein hai aur peeche kabhi nahi jaata.

Teen niyam:

- `FixedWindow(limit, length)`: time windows mein kata hai, `0 … length-1`, `length … 2*length-1` aur aage. Har window mein zyada se zyada `limit` requests andar jaati hain.
- `SlidingLog(limit, length)`: request tab andar jaati hai jab `now - length` se bade times par `limit` se kam requests andar gayi hon.
- `TokenBucket(size, every)`: bucket bhara hua shuru hota hai, `size` tokens ke saath. Request ek token leti hai, token na ho to mana hoti hai. Har us time par jo `every` ka multiple hai ek token wapas aata hai, us second ki requests se pehle, agar bucket bhara na ho.

`RateLimiter(defaultRule)`:

- `allow(client, now)` batata hai request andar gayi ya nahi. Jis client ka apna niyam nahi, wo default niyam par chalta hai. Clients ek doosre ki limit kabhi nahi khaate, chahe rule object ek hi ho.
- `setRule(client, rule)` client ko apna niyam deta hai. Client naye meter se phir shuru karta hai, tab bhi jab niyam wahi ho jo pehle tha.
- `clearRule(client)` client ka apna niyam hata deta hai aur true return karta hai. Client default niyam par naye sire se shuru karta hai. Apna niyam na ho to false, kuch nahi badalta.
- `denied(client)` batata hai is limiter mein is client ki ab tak kitni requests mana hui, sab niyam milakar. Anjaan client ka `0` hai.

Program ke paas apna chautha niyam hai, `Pause`, aur wo ek saath do limiters chalata hai.

Python mein: `new_meter`, `try_take`, `set_rule`, `clear_rule`.
