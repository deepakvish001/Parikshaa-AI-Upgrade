Kai servers requests ka jawab dete hain. Har server sirf ek chhoti table rakhta hai: `values` (milliseconds, badhte kram mein) ke har waiting time ke liye, uski **kitni** requests ne theek utna time liya. Boss ko **saare servers ki saari requests ko milakar** ek report chahiye: "p percent requests ne zyada se zyada itna time liya".

N requests time ke badhte kram mein hon, to 1 se 100 tak ke whole number p ke liye jawab is jagah wali value hai:

$$\text{rank} = \left\lceil \frac{p \cdot N}{100} \right\rceil$$

ginti 1 se shuru hoti hai. Koi values milayi ya average nahi ki jaati: jawab hamesha `values` ka hi ek number hai.

**Starter mein team ka program hai, aur uski report galat hai.** Jab tak ek server tha, har number sahi tha. Phir ek chhota doosra server juda. Ab pehle sample ki report kehti hai ki 95 percent requests ne zyada se zyada 210 ms liye. Par 110 mein se 10 requests ne 400 ms liye, aur 210 ms kisi ne nahi liye.

**`slow_report(values, counts, ps)` ko theek karo.** `values` mein m numbers hain, `counts` mein har server ki ek row aur m columns, `ps` mein maange gaye percents. `ps` ke kram mein har p ke liye `values` ki ek value return karo. Ho sakta hai kisi server par ek bhi request na aayi ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
