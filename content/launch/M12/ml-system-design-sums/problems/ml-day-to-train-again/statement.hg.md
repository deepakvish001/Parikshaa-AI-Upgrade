Model purana hota hai to paisa doobta hai, aur training mein bhi paisa lagta hai. Din 0 se `n - 1` mein se training ke din chuno taaki total kharch sabse kam ho.

**`training_days(loss, load, price, start, limit, gap)` likho.** Pehle teen 1-D integer arrays hain.

- `loss[g]`: $g$ din purane model ka har hazaar rides par nuksaan (rupees); `loss` mein `n + start` values hain aur inka badhna **zaroori nahi**.
- `load[d]`: din $d$ par hazaaron mein rides.
- `price[d]`: din $d$ ki subah training ka kharch. Naya model usi din se serve karta hai: us din age 0, agle din age 1, aur aage aise hi.
- Din 0 par abhi wale model ki age `start` hai.
- Zyada se zyada `limit` trainings. Do trainings ke beech kam se kam `gap` din; ye abhi wale model par bhi lagta hai, jo din 0 se `start` din pehle train hua tha.

$$\text{total} = \sum_{d} \text{load}_d \cdot \text{loss}[\text{age on day } d] + \sum_{d\ \text{with training}} \text{price}_d$$

**Sabse chhota total aur training ke dinon ki badhti list return karo.** Kharch barabar ho: **sabse kam trainings** wala plan lo; phir bhi tie ho to lists ko baayein se compare karo aur pehle farak par chhota din lo.
