Bijli office ke paas ek badi table hai: $n$ din rows hain, $d$ meters columns hain. Har column mein se uska average pehle hi hata diya gaya hai. Ek tool ne is table ko **patterns** mein toda hai aur har pattern ki ek taakat deta hai, sabse mazboot pehle: **singular values** $s_1 \ge s_2 \ge \dots \ge s_r$, jahan $r$, $n$ aur $d$ mein se chhota wala hai.

Pattern $j$ kitna variance rakhta hai, aur poore mein uska share kitna hai, ye hai:

$$v_j = \frac{s_j^2}{n - 1} \qquad p_j = \frac{v_j}{v_1 + v_2 + \dots + v_r}$$

Office ko sabse mazboot pattern se shuru karke itne kam patterns chahiye ki unke shares **milkar** 100 mein se `percent` tak **pahunch jaayein**. Theek utna hona bhi kaafi hai. Rounding ki wajah se, shares ka jod kam se kam `percent / 100 - 1e-9` ho to pahuncha hua maana jaata hai.

$k$ patterns rakhne ke liye office teen cheezein store karta hai: har din ke liye $k$ numbers, har meter ke liye $k$ numbers, aur $d$ averages.

**`keep_enough(s, n, d, percent)` likho.** `s` length $r$ ka 1-D float array hai. Chaar cheezein return karo: variances ka array, shares ka array, number $k$, aur kitne numbers store hue. Agar har singular value 0 ho, to saare shares 0 hain aur $k$ bhi 0 hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
