ALiBi wale attention weights nikaalo: har head dekhne wale word aur dekhe jaane wale word ke beech ki **har seat** ke liye score se ek fixed kiraya (uska **slope**) kaat ta hai. Kuch seekha nahi jaata.

Text me seats `0` se `n - 1` par `n` words hain. Sirf **aakhri `m`** words dekh rahe hain, isliye scores ki row `i` seat `q = n - m + i` ki hai. Word khud ko aur apne se pehle walon ko dekh sakta hai, baad wale ko kabhi nahi. Slope `c_h` wale head `h` ke liye:

$$A_{h,i,j} = S_{h,i,j} - c_h \cdot (q - j) \quad \text{for } j \le q$$

In allowed seats par softmax weights deta hai (exponentials bhaag unka sum); har seat `j > q` ka weight exact 0 hai.

**Slopes.** `H` heads ki ginti hai aur `p` wo sabse badi two ki power jiske liye `p ≤ H`.

- Heads `1` se `p` ke slopes, `i = 1, 2, ..., p` ke liye isi order me,

$$2^{-8i/p}$$

- Heads bach jaayein to wo ye slopes lete hain, `i = 1, 2, ..., H - p` ke liye isi order me,

$$2^{-8(2i-1)/(2p)}$$

`H = 2` par slopes 1/16 aur 1/256 hain; `H = 3` par slope 1/4 wala teesra head jud jaata hai.

**`fading_weights(S)` likho.** `S` `(H, m, n)` shape ka float64 hai, `m ≤ n`. **Weights return karo**, shape `(H, m, n)`. Scores 1000 jitne bade ya -1000 jitne chhote ho sakte hain. Mana wali seats ke scores kuch bhi ho sakte hain aur unka koi asar nahi hona chahiye. `S` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur weights print karta hai.
