**Anchors aise chuno ki mast sabse kam total kharche me safe ho. Wo kharcha batao, ya `-1` agar koi set use safe nahi banata.**

- Mast point `(0, 0)` par hai. `n` anchor points hain. Anchor `i` `(x[i], y[i])` par hai aur use lene ka kharcha `c[i]` hai.
- Tum **kitne bhi** anchors chun sakte ho.
- Mast **safe** tabhi hai jab wo kisi bhi horizontal direction me jhuk na sake. Ye theek tab hota hai jab `(0, 0)` chune hue anchors ke convex hull ke **strictly andar** ho, boundary par nahi.

Function `cheapestAnchors(xs, ys, costs)` likho (Python aur C me: `cheapest_anchors`).
