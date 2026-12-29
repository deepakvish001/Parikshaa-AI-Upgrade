`k` paints chuno jo photo ko kam error ke saath dobara banayein. Har pixel **sabse paas wale** paint se chhapta hai.

Pixel 0 se 255 tak ke teen numbers (red, green, blue) ka point hai. $N$ pixels $x_1, \dots, x_N$ par paints $p_1, \dots, p_k$ ki error hai

$$E = \frac{1}{N} \sum_{i=1}^{N} \min_{j} \|x_i - p_j\|^2$$

**`pick_paints(image, k)` likho.** `image` `(h, w, 3)` shape ka `uint8` array hai. `(k, 3)` shape ka **float array return karo**, values 0 se 255: kam **error** $E$ wale `k` paints. Wo image ke colours hona zaroori nahi, kisi bhi kram mein aur repeat ho sakte hain.

Judge tumhari error ko dhyaan se bane solution ki error $E^*$ se compare karta hai. Har test image par

$$E \le 1.3 \cdot E^* + 0.01$$

Image dekhe bina chune paints is bar ke paas nahi aate, aur buri shuruaat wali ek jaldi ki koshish bhi aksar chook jaati hai.
