Train ke ticket ki socho: har agla station utna hi aur kharcha badhata hai. Attention bhi doori ko aise dekh sakta hai. Head, dekhne wale shabd aur jise wo dekhta hai unke beech ki **har seat** ke liye score se ek tay kiraya kaat leta hai. Kuch seekha nahi jaata; bas har head ka apna kiraya hai, jise **slope** kehte hain.

Text mein `n` shabd hain, seats `0` se `n - 1` par. Sirf **aakhri `m`** shabd dekh rahe hain, isliye scores ki row `i` seat `q = n - m + i` ki hai. Shabd khud ko aur apne se pehle walon ko dekh sakta hai, baad wale ko kabhi nahi. Head `h` ka slope `c_h` ho to:

$$A_{h,i,j} = S_{h,i,j} - c_h \cdot (q - j) \quad \text{for } j \le q$$

In allowed seats par softmax weights deta hai (exponentials, apne jod se divide kiye hue); har seat `j > q` ka weight theek 0 hai.

**Slopes.** `H` heads ki ginti hai aur `p` do ki sabse badi power hai jisme `p ≤ H`.

- Heads `1` se `p` ke slopes, `i = 1, 2, ..., p` ke liye isi kram mein, ye hain:

$$2^{-8i/p}$$

- Agar heads bachte hain, to wo `i = 1, 2, ..., H - p` ke liye isi kram mein ye slopes lete hain:

$$2^{-8(2i-1)/(2p)}$$

`H = 2` par slopes 1/16 aur 1/256 hain; `H = 3` par 1/4 slope wala teesra head bhi jud jaata hai.

**`fading_weights(S)` likho.** `S` float64 hai, shape `(H, m, n)`, jahan `m ≤ n`. Weights, shape `(H, m, n)`, return karo. Scores 1000 tak bade ya -1000 tak chhote ho sakte hain. Mana ki hui seats ke scores kuch bhi ho sakte hain aur unka asar nahi hona chahiye. `S` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur weights print karta hai.
