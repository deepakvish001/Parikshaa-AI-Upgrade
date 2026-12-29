Instance masks aur class map ko ek panoptic map mein milao, phir Panoptic Quality se score karo.

Classes `0` se `K - 1` hain. `T` se neeche wali **things** hain (har gaadi apna piece); baaki **stuff** (ek class ke saare pixels ek piece).

**Part 1: `merge_map(masks, scores, classes, stuff, T, keep, area_min)`.** Khaali se shuru; 0 matlab free. Pieces paint order mein `1, 2, 3, ...`.

1. `N` masks score se lo, sabse zyada pehle (tie: chhota index). Mask ke free pixels gino. Koi na ho, ya uske kul pixels ke `keep` percent se **kam** hon, to skip. Warna free pixels ko agla piece banao. Paint hue pixels kabhi nahi badalte.
2. Phir stuff classes `T, T + 1, ..., K - 1` order mein: `stuff` mein us class ke free pixels gino; **kam se kam** `area_min` hon to unhe agla piece banao. Jahan `stuff` thing class bataye use ignore karo. (`K` pass nahi hota.)

`masks` `(N, H, W)` 0/1, `scores`, `classes` length `N`, `stuff` `(H, W)`. Map `(H, W)` aur piece 1, 2, 3 aur aage ki classes return karo.

**Part 2: `map_quality(pieces, piece_class, truth, truth_class, K)`.** `truth` mein pieces `1` se `S` hain, classes `truth_class`; 0 **void** hai. Paint $p$ aur sachche $g$ ke liye $p'$ void pixels hataya $p$ hai:

$$\text{IoU}(p, g) = \frac{|p' \cap g|}{|p' \cup g|}$$

Same class aur IoU 0.5 se **zyada** ho to **match**. Har class: `TP` matches; `FP` bina match wale paint pieces, jiske **aadhe se zyada** pixels void par hon use na ginte hue; `FN` bina match wale sachche pieces.

$$\text{PQ}_{class} = \frac{\text{sum of the IoU of its matches}}{TP + FP / 2 + FN / 2}$$

Sab zero ho to `-1`, mean se bahar. `K` values $\text{PQ}_{class}$ aur gine jaane wali classes ka mean return karo. Inputs ko mat badalna.
