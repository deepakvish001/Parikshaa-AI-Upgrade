**`slow_report(values, counts, ps)` theek karo.** Ye **saare servers ki saari requests milakar** batata hai "p percent requests ne zyada se zyada itna time liya", aur ek se zyada server par galat hai. Pehle sample me wo kehta hai 95 percent ne zyada se zyada 210 ms liye, par 110 me se 10 requests ne 400 ms liye, aur kisi ne 210 ms nahi.

Har server sirf ek chhoti table rakhta hai: `values` ke har waiting time (milliseconds, badhte order me) ke liye, uski **kitni** requests ne theek utna liya. Time ke badhte order me N requests hon, to 1 se 100 tak ke whole number p ki value is jagah wali hai

$$\text{rank} = \left\lceil \frac{p \cdot N}{100} \right\rceil$$

1 se ginkar. Answer hamesha `values` ka koi number hota hai.

`values` me m numbers hain, `counts` me har server ki row aur m columns, `ps` me chahiye percents. `ps` ke order me har p ke liye `values` ki ek value return karo. Kisi server ke paas koi request na ho, ye ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
