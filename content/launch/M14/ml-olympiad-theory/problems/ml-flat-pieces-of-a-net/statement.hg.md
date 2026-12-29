Plane par ek hidden layer wale ReLU net ki bend lines, corners aur flat regions exact gino.

**`flat_pieces(w, b, c)` likho.** `w` int64 `(n, 2)`, rows $(u_j, v_j)$; `b`, `c` int64 length `n`:

$$f(x, y) = \sum_{j=1}^{n} c_j \cdot \max(0, \; u_j x + v_j y + b_j)$$

Saare weights whole numbers hain; koi bhi 0 ho sakta hai, aur units ki position ke baare mein koi vaada nahi.

- **Bend line** ek seedhi line hai, dono taraf anant, jiske kisi point par $f$ ka gradient nahi.
- **Corner** do ya zyada bend lines par wala point hai.
- **Flat piece** plane ka juda hua khula hissa hai, jitna bada ho sake, jahan har point par $f$ ka gradient hai (yaani wahan $f$ ek hi flat formula). Same formula wale pieces jo side se nahi chhoote, phir bhi do pieces hain.

**Teen whole numbers return karo:** bend lines, corners aur flat pieces. Koi bend na ho to poora plane ek piece. Ginti exact honi chahiye. Inputs ko mat badalna.
