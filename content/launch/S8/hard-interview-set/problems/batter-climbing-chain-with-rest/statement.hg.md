**Array `score` se neeche ke do rules ke saath zyada se zyada kitne matches chun sakte ho, ye batao.** `n` matches hain, aur `score[i]` match `i` ke runs hain.

Chune hue matches apne asli order me rehte hain. Saath saath wale do picks ke liye:

- baad wale match ka number pehle wale se kam se kam `G` zyada ho;
- baad wala score pehle wale se **zyada** ho, par **zyada se zyada** `D` runs se.

Sirf ek match chunna hamesha allowed hai.

Function `longestClimb(score, G, D)` likho (Python aur C me: `longest_climb`).
