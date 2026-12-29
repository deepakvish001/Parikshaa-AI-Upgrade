**`Circle`, `Rect`, `Cut` aur `Rangoli` classes likho**, taaki rangoli farsh ke kisi bhi point ka rang bata sake.

`Shape` interface diya hua hai. Usme ek method hai, `contains(x, y)`: kya ye point shape mein hai? Saare number poore hain, aur **border par ka point shape mein hi hai**.

- `Circle(cx, cy, r)`: centre aur radius. Point isme hai jab `(x-cx)² + (y-cy)²` zyada se zyada `r²` ho.
- `Rect(x1, y1, x2, y2)`: aamne saamne ke do kone, `x1 ≤ x2` aur `y1 ≤ y2` ke saath.
- `Cut(outer, inner)`: `outer` shape jisme se `inner` shape kaat liya gaya hai. Point isme hai jab wo `outer` mein hai aur `inner` mein nahi. Dono kisi bhi kism ke shape ho sakte hain, cut bhi.
- `Rangoli()` khaali shuru hoti hai aur uske teen methods hain:
  - `add(colour, shape)` ek rangeen shape pehle walon ke upar rakhta hai.
  - `colourAt(x, y)` us **sabse upar** wale shape ka rang return karta hai jisme point hai, ya `floor` jab koi na ho.
  - `layersAt(x, y)` return karta hai ki kitne shapes mein ye point hai.

Tumhari classes ke aas paas ke program ke paas apna ek shape hai, `Diamond`. Wo use tumhari `Rangoli` mein jodta hai aur tumhare `Cut` mein bhi daalta hai. Isliye koi class ye na pooche ki shape kis kism ka hai.

Python mein methods ke naam `colour_at` aur `layers_at` hain.
