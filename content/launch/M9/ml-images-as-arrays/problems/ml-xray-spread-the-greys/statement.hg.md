Flat image ke greys ko histogram equalisation se phailao.

`photo` `uint8` array `(H, W)` hai, $N = H \cdot W$.

- `hist` mein 256 entries hain: $\text{hist}_v$ theek $v$ grey wale pixels ki ginti.
- $F(v)$ **zyada se zyada** $v$ grey wale pixels ki ginti.
- $m$ photo ke sabse chhote grey ka $F$.

Grey $v$ wala har pixel banta hai

$$\text{new}(v) = \text{round}\left(255 \cdot \frac{F(v) - m}{N - m}\right)$$

`round` sabse paas ke whole number par jaata hai, aur **aadha hamesha upar** (42.5, 43 banta hai; 76.5, 77). To sabse chhota grey 0 aur sabse bada 255 banta hai.

Saare pixels ka grey same ho ($N = m$) to photo waisi hi rehti hai.

**`spread_greys(photo)` likho.** **Purani** photo ka length 256 ka integer array `hist`, aur nayi photo, integer array `(H, W)`, return karo. `photo` ko mat badalna.
