Jin dinon ka price hai unse bina price wale dinon ka price predict karo. Asli price ek **smooth curve par chalta hai jo zyada se zyada do baar mudti hai**, plus thoda noise.

**`season_price(days, prices, new_days)` likho.** `days` aur `prices` barabar lambai ke 1-D arrays hain: seekhne wali rows. `new_days` bina price wale dinon ka 1-D array hai. Har naye din ke price wala **1-D array return karo**, usi kram mein. Inputs mat badalna.

Din poora number hai, spreadsheet ki tarah dates ginkar: 12 bhi ho sakta hai, 45210 bhi. `days` mein ek din kai baar aa sakta hai. Har naya din `days` ke pehle aur aakhri din ke beech hai.

**Bar:** tumhare prices $p_i$ digit-digit match hona zaroori nahi. Judge ke paas unhi rows se bana smooth curve ka apna andaaza $c_i$ hai. $\bar{c}$ ek case ke $c_i$ ka mean ho, to case tab pass hota hai jab

$$\sum_i (p_i - c_i)^2 \le 0.05 \cdot \sum_i (c_i - \bar{c})^2$$

Yaani tumhari miss curve ke apne spread ke 5% se zyada nahi. Har case pass hona chahiye. Ek seedhi line ye bar paar nahi karti.
