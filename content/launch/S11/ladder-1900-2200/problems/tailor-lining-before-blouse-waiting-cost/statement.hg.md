`n` jobs hain, aur job `i` me `t[i]` minute lagte hain. **Saare niyam maante hue kaam ka kram chuno aur sabse kam total nuksaan nikaalo.**

- Agar `p[i]` 0 nahi hai, to job `i` se pehle job `p[i]` karni hogi (blouse ko uska astar chahiye).
- Har job zyada se zyada ek job ka intezaar karti hai, aur `p[i] < i`.
- Ek time par ek job hoti hai, bina break ke, minute 0 se.
- Agar job `i` minute `C` par poori hoti hai, to `w[i] · C` rupaye ka nuksaan hota hai.

Function `minWaiting(n, t, w, p)` likho (Python aur C me: `min_waiting`) jo ye rakam lautaye.
