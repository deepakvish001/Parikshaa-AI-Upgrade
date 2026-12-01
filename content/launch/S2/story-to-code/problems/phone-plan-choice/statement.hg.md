Kavya Pune ke ek college hostel me rehti hai. Uski phone company agle 30 din ke mahine ke liye use do data plan deti hai:

- **daily plan** **har us din ke liye jis din wo data use karti hai** `d` rupaye leta hai. Bina data wala din free hai;
- **monthly plan** poore 30 din ke `m` rupaye leta hai, chahe wo data use kare ya na kare.

Kavya ne apna timetable pehle hi bana liya hai, isliye use din pata hain. Din 1 se 30 tak har din `i` ke liye wo `1` likhti hai agar us din data use karegi, aur `0` agar nahi karegi (un dinon wo ghar par Wi-Fi par hoti hai).

**Kaunsa plan sasta hai, aur wo kitne ka padta hai?**

Function `choosePlan(d, m, used)` likho. Ise dono keematein aur 30 values ka array `used` milta hai, aur ye do cheezein lautata hai: saste plan ki keemat aur uska naam, `DAILY` ya `MONTHLY`. Agar dono plan bilkul barabar ke hon, to wo keemat aur naam `SAME` lautao. Baaki program input padhta hai aur keemat aur naam ek line me print karta hai.

Agar Kavya kisi bhi din data use nahi karti, to daily plan 0 ka padta hai, isliye jawab `0 DAILY` hai. Keematein badi ho sakti hain: daily bill `3 × 10^10` tak ja sakta hai, jo 32-bit `int` me nahi aata.
