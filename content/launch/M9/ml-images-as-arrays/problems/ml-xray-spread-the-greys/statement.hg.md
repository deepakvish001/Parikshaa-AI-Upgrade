Ek chhote hospital mein X-ray pictures feeki dikhti hain: unke lagbhag saare greys paas paas hain, isliye patli daraar dikhna mushkil hai. Doctor chahte hain ki greys phail jaayein. Jo grey bahut pixels mein hai use zyada jagah milni chahiye.

X-ray ek grey photo hai, `(H, W)` shape ka array: `H` rows, `W` columns, aur har pixel ka 0 (kaala) se 255 (safed) tak ka ek whole number. $N = H \cdot W$ pixels ki ginti hai.

- **Histogram** `hist` mein 256 entries hain. $\text{hist}_v$ un pixels ki ginti hai jinka grey theek $v$ hai. Jo grey kabhi nahi aata uska 0 hai.
- $F(v)$ un pixels ki ginti hai jinka grey **zyada se zyada** $v$ hai.
- $m$ photo ke sabse chhote grey ka $F$ hai: yaani wo sabse chhota grey kitne pixels mein hai.

Grey $v$ wale har pixel ko naya grey milta hai

$$\text{new}(v) = \text{round}\left(255 \cdot \frac{F(v) - m}{N - m}\right)$$

Yahan `round` sabse paas ke whole number par jaata hai, aur **aadha hamesha upar jaata hai**: 42.5 se 43 aur 76.5 se 77. Isliye sabse chhota grey 0 banta hai aur sabse bada 255.

Agar saare pixels ka grey ek hi hai, to $N = m$ hai aur formula nahi chal sakta. Tab photo waisi hi rehti hai.

**`spread_greys(photo)` likho.** `photo` ek `uint8` array hai, shape `(H, W)`. `hist` return karo, yaani **purani** photo ke liye length 256 ka integer array, aur nayi photo, `(H, W)` shape ka integer array. `photo` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
