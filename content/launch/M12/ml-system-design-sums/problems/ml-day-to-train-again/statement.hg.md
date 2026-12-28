Ek cab app ka fare model purana hone par kharab hota jaata hai, aur har galat fare paisa khaata hai. Naya model train karna bhi paisa leta hai, aur daam har din ek jaisa nahi. Agle `n` dinon ka plan banao, number 0 se `n - 1`.

- $g$ din purana model har hazaar rides par `loss[g]` rupaye khota hai. Ye naapa gaya hai; ye hamesha badhe, **zaroori nahi**.
- Din $d$ par `load[d]` hazaar rides hain.
- Din $d$ ki subah tum `price[d]` rupaye dekar train kar sakte ho. Naya model usi din se chalta hai: din $d$ par age 0, agle din 1, aur aise hi aage.
- Abhi wale model ki age din 0 par `start` hai.
- Zyada se zyada `limit` trainings ho sakti hain. Do trainings mein kam se kam `gap` din ka farq hona chahiye, aur ye abhi wale model par bhi lagta hai, jo din 0 se `start` din pehle train hua tha.

$$\text{total} = \sum_{d} \text{load}_d \cdot \text{loss}[\text{age on day } d] + \sum_{d\ \text{with training}} \text{price}_d$$

**`training_days(loss, load, price, start, limit, gap)` likho.** Pehle teen 1-D integer arrays hain, aur `loss` mein `n + start` values hain. Sabse chhota total aur training ke dinon ki list badhte kram mein return karo. Kai plans ka total barabar ho to **sabse kam trainings** wala lo; phir bhi kai hon to unki lists baayein se milao aur jahan pehli baar farq ho wahan chhote din wala lo.
