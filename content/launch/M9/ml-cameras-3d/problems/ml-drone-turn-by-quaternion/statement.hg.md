Ek drone apna har mod chaar numbers $(w, x, y, z)$ mein likhta hai, jise **quaternion** kehte hain. Uska camera drone par ek fixed tirchhepan se laga hai, aur ye tirchhapan 3 × 3 rotation matrix `mount` mein diya hai.

Pehle quaternion ko uski length $\sqrt{w^2 + x^2 + y^2 + z^2}$ se divide karo. Phir $v = (x, y, z)$ ke saath wo point $p$ ko aise ghumata hai

$$p' = p + 2w\,(v \times p) + 2\,v \times (v \times p)$$

yahan $\times$ cross product hai. Chaar numbers $-w, -x, -y, -z$ bhi wahi mod dete hain.

Camera ka dekha point $p$ pehle mount se ghoomta hai ($M p$, $p$ column hai), phir row 0 ke mod se, phir row 1 se, aur aise hi aage. Har mod zameen ke fixed axes ke hisaab se hai.

**`drone_after_turns(quats, mount, points)` likho.** `quats` ki shape `(k, 4)` hai, har row `w, x, y, z` hai aur uski length hamesha 1 **nahi** hoti; `k` 0 bhi ho sakta hai. `mount` ki shape `(3, 3)` hai aur `points` ki `(n, 3)`. Do arrays return karo:

- ghoome hue points, shape `(n, 3)`;
- length 1 wala wo ek quaternion `(w, x, y, z)` jo mount aur saare mod ek saath kar de. Aise do hote hain; wo return karo jiska **pehla number jiska size** `0.000001` **se zyada hai**, positive ho.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
