Wo error codes dhoondo jo release ke baad badh gaye, requests mein unke hisse se, ginti se nahi.

Ek stock broker ka market khulte hi tumhari team ne chaar gateway servers par version 2 lagaya, **ek ke baad ek**. Manager likhta hai: "Errors teen guna ho gaye. Ise wapas lo!" Par orders bhi badhe the.

**`compare_release(servers, requests, least)` likho.**

- `servers`: har server ka naam aur us par version 2 shuru hone ka time, `"HH:MM:SS"`, ya `null` agar purana version hai.
- `requests`: kisi bhi kram mein records, `{"at": "09:20:03", "server": "gw1", "code": "E42"}`. Request theek rahi to `code` `null` hai.
- `least`: kam se kam itne errors hon tabhi baat karni hai.

**Niyam**

1. Request **after** mein hai agar uska time **uske apne server par** version 2 shuru hone ke barabar ya baad ka hai, warna **before** mein.
2. Ek taraf code ka hissa: uski requests, us taraf ki saari requests se divide, theek wali bhi shaamil. Jo code wahan kabhi nahi aaya uska hissa 0 hai.
3. Code **worse** hai agar wo after mein kam se kam `least` baar aata hai, aur uska hissa before ke hisse ke **do guna se zyada** hai. Theek-theek milao: "theek do guna" worse nahi hai.
4. Kisi ek taraf koi request nahi, to koi code worse nahi.

`{"before": ..., "after": ..., "worse": [...]}` **return karo**: har taraf ki requests ki ginti, aur har worse code ke liye `{"code": ..., "before": ..., "after": ...}` uski ginti ke saath. `worse` ko after ki ginti se sort karo, sabse badi pehle, phir code se.
