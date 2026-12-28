Ek aam ki dukaan ne season ke kuch dinon ka daam likha. Baaki dinon ka kisi ne nahi likha. Asli daam ek **smooth curve par chalta hai jo zyada se zyada do baar mudta hai** (jaise pehle neeche, phir upar). Jo likha hai wo yahi curve hai, saath mein us din ke mol-bhaav ka thoda noise.

**`season_price(days, prices, new_days)` likho.** `days` aur `prices` barabar lambai ke 1-D arrays hain: inhi rows se seekhna hai. `new_days` un dinon ka 1-D array hai jinka daam nahi pata. Har naye din ka apna daam usi kram mein 1-D array mein return karo. Inputs ko mat badalna.

Din ek poora number hai, jaise spreadsheet tareekh ginti hai: wo 12 bhi ho sakta hai aur 45210 bhi. Ek hi din `days` mein kai baar aa sakta hai, alag customers se. Har naya din `days` ke pehle aur aakhri din ke beech hai.

**Ye "bar tak pahuncho" wala problem hai.** Tumhare daam $p_i$ ka har digit milna zaroori nahi. Judge ke paas naye dinon par smooth curve ka apna andaza $c_i$ hai, jo inhi rows se bana hai. Ek case ke $c_i$ ka mean $\bar{c}$ ho, to wo case tab pass hai jab

$$\sum_i (p_i - c_i)^2 \le 0.05 \cdot \sum_i (c_i - \bar{c})^2$$

Yaani tumhari chook curve ke apne phailaav ki zyada se zyada 5% ho. Har case pass hona chahiye. Rows ke beech ek seedhi line is bar tak nahi pahunchti.
