Wo program theek karo jo har meter ki **us din** ki khapat ka andaaza pichhle dinon ke average se lagata hai. Andaaza har subah chhe baje lagta hai.

Har reading ek row hai: meter ka number, din (poora number) aur us din ki units. Row $i$ aur `w` din ki window ke liye number ye hona chahiye:

$$a_i = \frac{1}{|K_i|} \sum_{k \in K_i} u_k$$

$u_k$ row $k$ ki units hain, aur $K_i$ mein **usi meter** ki wo rows $k$ hain jinka din $day_i - w$ se $day_i - 1$ tak ho, dono shaamil. $|K_i|$ un rows ki ginti hai. Aisi koi row na ho to row $i$ ka jawab diya gaya number `empty` hai.

- Rows **kisi kram mein nahi** aati, aur jawab rows ke kram mein hi rehne chahiye.
- Window **din** ginti hai, rows nahi. Bina reading wala din bas gayab hai.
- Ek meter ki ek din ki kai rows ho sakti hain. Har ek row gini jaati hai.

Editor wala program bina error ke chalta hai, par:

- purani rows par andaaze lagbhag perfect the; live use karne par kharab hain;
- meters ka average day 0 par bhi aa jaata hai, jo sabse pehla din hai aur tab kuch pata ho hi nahi sakta.

**Galtiyan dhoondho aur `past_average(meter, day, units, w, empty)` theek karo.** Pehle teen barabar lambai ke 1-D arrays hain. Har row ke ek number wala **1-D float array return karo**. Inputs mat badalna.
