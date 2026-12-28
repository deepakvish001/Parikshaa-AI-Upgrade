Ek tea stall apni photo ka poster chhapwana chahta hai, par printer sirf `k` paints mila sakta hai. Har pixel us paint se chhapta hai jo uske colour ke **sabse paas** hai. Pixel 0 se 255 tak ke teen numbers (red, green, blue) wala ek point hai, aur $N$ pixels $x_1, \dots, x_N$ par paints $p_1, \dots, p_k$ ka error ye hai:

$$E = \frac{1}{N} \sum_{i=1}^{N} \min_{j} \|x_i - p_j\|^2$$

**`pick_paints(image, k)` likho.** `image` shape `(h, w, 3)` ka `uint8` array hai. Shape `(k, 3)` ka float array return karo jismein values 0 se 255 tak hon: `k` paints jinka error $E$ **chhota** ho. Zaroori nahi ki paints image ke hi colours hon, wo kisi bhi kram mein aa sakte hain, aur repeat ho sakte hain.

Koi ek sahi jawab nahi hai. Judge aapke paints ka error khud image se nikaalta hai aur use ek dhyaan se bane solution ke error $E^*$ se compare karta hai. Aap tab pass hain jab

$$E \le 1.3 \cdot E^* + 0.01$$

Har test image ko pass hona hai. Image ko dekhe bina chune gaye paints is bar ke paas bhi nahi aate, aur kharaab shuruaat wali ek jaldi ki koshish bhi aksar chook jaati hai.
