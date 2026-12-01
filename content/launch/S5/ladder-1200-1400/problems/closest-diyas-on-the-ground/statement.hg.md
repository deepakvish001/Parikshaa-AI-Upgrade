Diwali ki raat Varanasi me Ganga Ram school hostel ka aangan diyon se bhara hai. Warden aangan par ek grid banata hai aur likhta hai ki har diya kahan rakha hai: diya `i` bindu `(x, y)` par hai, centimetre me. Do diye ek hi jagah par bhi ho sakte hain.

Bahut paas rakhe diye ek doosre ki lau bhadka sakte hain. Jalaane se pehle warden jaanna chahta hai ki do sabse paas wale diye kitne paas hain.

**Do alag diyon ke beech sabse chhoti squared doori print karo: saare jodon par `(x1 − x2)² + (y1 − y2)²` ki sabse chhoti value.**

Squared doori ek poora number hai, to use bilkul sahi print karo; square root mat lo. Agar do diye ek jagah par hain, to jawab `0` hai.

Jaise, `(5, 1)`, `(6, 3)` aur `(0, 0)` me sabse paas ka joda `(5, 1)` aur `(6, 3)` hai, squared doori `1² + 2² = 5` ke saath.

Ek function `closestPair(pts)` likho (Python aur C me `closest_pair`). 40000 tak diye ho sakte hain, to har joda jaanchna, lagbhag 800 million jode, bahut dheema hai. Coordinates size me `10^6` tak jaate hain, to fark `2 · 10^6` aur uska square `4 · 10^12` ho sakta hai: squares ke liye 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
