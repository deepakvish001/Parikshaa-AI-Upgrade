**Rectangle ke jis hisse ko diamond dhakta hai, uske area ka dugna batao.** Area ka dugna hamesha poora number hota hai. Kai test cases hain.

- Plane ke coordinates integer hain.
- Diamond (charging mat) har wo point `(x, y)` dhakta hai jahan `|x - cx| + |y - cy| ≤ r` ho. Yaani wo ek kone par khada square hai.
- Rectangle (robot stall) `(x1, y1)` se `(x2, y2)` tak hai, jiski sides axes ke parallel hain.

Function `sharedArea(cx, cy, r, x1, y1, x2, y2)` likho (Python aur C me: `shared_area`) jo ye value lautaye.
