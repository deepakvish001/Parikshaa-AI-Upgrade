30 din ke mahine ke liye do data plans hain:

- **daily plan** ka `d` rupees **har us din jab data use ho**. Bina data wale din kuch nahi;
- **monthly plan** ka `m` rupees poore 30 din ke, data use ho ya na ho.

1 se 30 tak har din `i` ke liye data use hoga to `1`, warna `0` milta hai. **Kaunsa plan sasta hai aur uska kharcha kitna?**

Function `choosePlan(d, m, used)` likho. Ise dono keematein aur 30 values ka array `used` milta hai, aur ye do cheezein lautata hai: saste plan ki keemat aur uska naam, `DAILY` ya `MONTHLY`. Agar dono plan bilkul barabar ke hon, to wo keemat aur naam `SAME` lautao. Baaki program input padhta hai aur keemat aur naam ek line me print karta hai.

Agar Kavya kisi bhi din data use nahi karti, to daily plan 0 ka padta hai, isliye jawab `0 DAILY` hai. Keematein badi ho sakti hain: daily bill `3 × 10^10` tak ja sakta hai, jo 32-bit `int` me nahi aata.
