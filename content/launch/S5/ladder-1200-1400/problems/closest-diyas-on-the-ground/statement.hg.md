Tumhe grid par `n` diyon ki jagah di hai: diya `i` point `(x, y)` par hai, centimetre me. Do diye ek hi jagah ho sakte hain.

**Do alag diyon ke beech sabse chhoti squared distance print karo: saare pairs me `(x1 − x2)² + (y1 − y2)²` ki sabse chhoti value.**

Ye poora number hai, isliye theek theek print karo aur square root mat lo. Do diye ek jagah hon to jawab `0` hai.

Jaise `(5, 1)`, `(6, 3)` aur `(0, 0)` me sabse paas ka pair `(5, 1)` aur `(6, 3)` hai: `1² + 2² = 5`.

`closestPair(pts)` function likho (Python aur C me: `closest_pair`). 40000 diye ho sakte hain, isliye har pair check karna, lagbhag 800 million, bahut slow hai. Coordinates `10^6` tak ke size ke hain, isliye fark `2 · 10^6` aur uska square `4 · 10^12` ho sakta hai: squares ke liye 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
