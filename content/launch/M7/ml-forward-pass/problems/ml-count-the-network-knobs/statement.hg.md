Network download karne ya chalane se pehle ek chhota sa hisaab bata deta hai ki wo kitna bada hai. Har weight aur har bias ek number hai jise training knob ki tarah ghuma sakti hai. Yahi numbers network ke **parameters** hain.

Network mein `L` layers hain. `sizes` mein `L + 1` poore numbers $d_0, d_1, \ldots, d_L$ hain: layer $k$ andar $d_{k-1}$ numbers leti hai aur $d_k$ deti hai. Isliye uske weights `W` ka shape $(d_{k-1}, d_k)$ hai, aur uske bias `b` ka, **agar bias hai to**, $(d_k,)$. Batch `X` ka shape $(n, d_{k-1})$ hai, har example ki ek row, aur layer `X @ W + b` nikaalti hai.

**`count_knobs(sizes, has_bias, bits, n)` likho.** `has_bias` `L` values ki list hai, 1 agar us layer mein bias hai aur 0 agar nahi. Chaar cheezein return karo:

1. har layer ke parameters ki list;
2. poore network ke parameters ki kul ginti;
3. unhe rakhne ke liye **bytes**. Har parameter `bits` bits leta hai, aur 8 bits ka ek byte hota hai. Saare parameters ek ke baad ek bina khaali jagah ke rakhe jaate hain, aur sirf ant mein poore byte tak **upar** round karte hain;
4. `n` rows ke ek batch ke **multiply-adds**. Jab bhi ek weight kisi input se multiply hokar sum mein judta hai, wo ek gina jaata hai. Bias jodna nahi gina jaata.

Chaaron bilkul sahi poore numbers hone chahiye. Function ke aas paas ka program cases padhta hai aur result print karta hai.
