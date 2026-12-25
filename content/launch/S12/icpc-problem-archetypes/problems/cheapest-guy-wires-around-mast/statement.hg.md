Ek nayi crane ka mast point `(0, 0)` par khada hai. Yard me `n` anchor points hain jahan guy wire (thaamne wala taar) baandha ja sakta hai. Anchor `i` `(x[i], y[i])` par hai aur use lene ka kharcha `c[i]` hai.

Mast **safe** tabhi hai jab wo kisi bhi horizontal direction me jhuk na sake. Ye theek tab hota hai jab point `(0, 0)` chune hue anchors ke convex hull ke **strictly andar** ho, boundary par nahi. Tum **kitne bhi** anchors chun sakte ho.

**Mast ko safe banane wale anchors ke set ka sabse kam total kharcha batao, ya koi set na ho to `-1`.**

Function `cheapestAnchors(xs, ys, costs)` likho (Python aur C me: `cheapest_anchors`).
