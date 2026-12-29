Ek stock broker ke paas chaar gateway servers hain. Tumhari team ne aaj subah un par version 2 lagaya, **ek ke baad ek server**, theek jab market khula. Das baje broker ka manager likhta hai: "Tumhari release ke baad errors teen guna ho gaye. Ise wapas lo!"

Ho sakta hai sach ho. Par khulne ke baad orders bhi bahut zyada hote hain, aur zyada orders ke saath har tarah ke errors bhi zyada aate hain. Tum **hissa** milate ho, ginti nahi.

**`compare_release(servers, requests, least)` likho.**

- `servers` ek dict hai: har server ka naam aur wo time jab us par version 2 shuru hua, `"HH:MM:SS"`, ya `null` agar us par abhi purana version hai.
- `requests` mein har request ka ek record hai: `{"at": "09:20:03", "server": "gw1", "code": "E42"}`. Request theek rahi to `code` `null` hai. Records kisi bhi kram mein ho sakte hain.
- `least` errors ki wo sabse chhoti ginti hai jis par baat karna banta hai.

Request **after** mein hai agar uska time **uske apne server par** version 2 shuru hone ke time ke barabar ya baad ka hai; warna wo **before** mein hai.

Ek code **worse** hai agar dono baatein sach hon:

- wo after mein kam se kam `least` baar aata hai;
- after ki saari requests mein uska hissa, before ki saari requests mein uske hisse ke **do guna se zyada** hai. (Hissa yaani is code wali requests ki ginti, us taraf ki saari requests se divide, theek wali bhi shaamil. Jo code pehle kabhi nahi aaya uska hissa wahan 0 hai.)

Agar kisi ek taraf ek bhi request nahi hai, to kuch milaya nahi ja sakta, aur koi code worse nahi hai.

`{"before": ..., "after": ..., "worse": [...]}` return karo: har taraf ki requests ki ginti, aur har worse code ke liye `{"code": ..., "before": ..., "after": ...}` uski ginti ke saath. `worse` ko after ki ginti se sort karo, sabse badi pehle; barabar ho to code se. Theek-theek milao: "theek do guna" worse nahi hai.
