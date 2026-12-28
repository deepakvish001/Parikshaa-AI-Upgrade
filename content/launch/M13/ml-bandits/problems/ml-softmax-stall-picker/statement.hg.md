Raghu gaon ke weekly haat mein visitors ko ghumata hai. Bahut log kehte hain "kahin bhi le chalo". Wo `k` stalls mein se har ek ka score rakhta hai. Achhe stalls ko zyada visitors milne chahiye, par har stall ka kuch chance rehna chahiye. Isliye stall `i` ka hissa hai

$$p_i = \frac{\exp(s_i / \tau)}{\sum_{j} \exp(s_j / \tau)}$$

jahan $s_i$ uska score hai aur $\tau$, yaani **temperature**, batata hai ki wo logon ko kitna khul kar baantta hai. Chhota $\tau$ lagbhag sabko best stall par bhejta hai; bada $\tau$ saare stalls ko ek jaisa maanta hai.

Ek visitor ka stall chunne ke liye wo diya hua number `u` leta hai, 0 se 1 tak. Hisson ko stalls ke kram mein ek ke baad ek rakho: pehle stall 0, phir stall 1, aur aage. Visitor us **pehle stall par jaata hai jahan hisson ka running total `u` se bada ho**.

Scores rupayon mein bikri hain, isliye wo das lakh tak ho sakte hain, aur hisse tab bhi sahi aane chahiye.

**`send_visitors(scores, tau, draws)` likho.** `scores` aur `draws` 1-D float arrays hain aur `tau` ek positive number. `k` hisson ka array return karo aur chune hue stalls ka array, `draws` ke har number ke liye ek. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
