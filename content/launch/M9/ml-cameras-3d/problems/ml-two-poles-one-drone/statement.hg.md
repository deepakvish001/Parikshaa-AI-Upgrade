Kai photos ke marks se har pole ki 3D jagah nikaalo.

Har photo ka 3 × 4 **camera matrix** $P$ hai jo jagah $(X, Y, Z)$ ko pixel $(a/c, b/c)$ par le jaata hai, $(a, b, c) = P(X, Y, Z, 1)$. $P$ ka multiple wahi pixels deta hai, aur diye matrices **kisi bhi size aur sign** ke hain.

Pehle har $P$ ko ek form mein laao: uski aakhri row ke pehle teen numbers ki length se divide karo; phir uske left 3 × 3 ka determinant negative ho to saare numbers ka sign badlo. Ab $c$ **depth** hai: jagah kitna aage hai, peeche ho to negative.

Pole ki jagah wo $(X, Y, Z)$ hai jiska, use dikhane wali photos par, ye sum sabse kam ho, $(u, v)$ mark hai:

$$\sum \left((u\,c - a)^2 + (v\,c - b)^2\right)$$

**`locate_poles(cams, marks, shown)` likho.** `cams` `(m, 3, 4)`, `marks` `(n, m, 2)`, `shown` boolean `(n, m)`: kya pole `i` photo `j` mein marked hai? Na dikhe marks `-1, -1` hain aur kuch matlab nahi. Return karo:

- status `(n,)`: 2 se kam photos mein ho to `0`; dikhane wali **har photo** mein depth 0 se upar ho to `1`; warna `2`, jhootha match;
- jagah `(n, 3)`, status 0 ke liye `0, 0, 0` (status 2 ki jagah phir bhi report hoti hai);
- pixel error `(n,)`, status 0 ke liye `0`: pole dikhane wali photos par mark aur jagah ke pixel ki squared doori ke mean ka root.

Inputs ko mat badalna.
