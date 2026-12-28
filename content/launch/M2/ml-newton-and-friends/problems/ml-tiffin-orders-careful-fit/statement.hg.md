Ek naya tiffin kitchen apne orders likhta hai. Samay `x` (hafton mein) par uske paas `y` orders the. Maalik ko is curve par bharosa hai

$$m(x) = c + a \, e^{b x}$$

aur use aise `a`, `b`, `c` chahiye jinse **miss** $C = \sum_i (m(x_i) - y_i)^2$ chhota ho. Badi chhalaang tez hoti hai par kharab jagah gira sakti hai, isliye ek number `damp` chhalaang ko rok kar rakhta hai.

Maan lo $p = (a, b, c)$, $r$ un $m(x_i) - y_i$ ka column hai, aur $J$ wo table hai jisme har reading ki ek row aur teen columns hain: `a`, `b`, `c` ke hisaab se $m(x_i)$ ke slopes. Ek **try** ye karta hai:

1. Chhalaang $s$ yahan se nikalo: $(J^\top J + \text{damp} \cdot I) \, s = -J^\top r$.
2. Agar curve $p$ mein seedha hota, to chhalaang ke baad miss $\|r + J s\|^2$ hota. Isliye vaada kiya hua drop $q = C - \|r + J s\|^2$ hai. Agar $q \le 10^{-8} (1 + C)$ ho, to turant ruk jao: ye try kuch nahi badalta.
3. $p + s$ par asli miss nikalo. Try **achha** hai jab wo miss finite number ho aur asli drop kam se kam $0.1 \, q$ ho.
4. Achhe try ke baad $p$ ban jaata hai $p + s$ aur `damp` ban jaata hai `damp / 3`, par `0.0001` se kam kabhi nahi. Kisi bhi doosre try ke baad $p$ wahin rehta hai aur `damp` ban jaata hai `4 * damp`.

**`careful_fit(x, y, start, damp, tries)` likho.** `x` aur `y` shape `(n,)` ke float arrays hain, `start` float array hai jisme `a, b, c` hain. Zyada se zyada `tries` tries karo. Teen cheezein return karo: aakhri $p$ shape `(3,)` ke array mein, uska miss $C$, aur aakhri `damp`. Inputs ko mat badalna.

Jo $e^{bx}$ float ke liye bahut bada ho, use finite nahi maana jaata. Readings unknowns se kam ho sakti hain, saare `x` barabar ho sakte hain, aur `a` 0 se shuru ho sakta hai.
