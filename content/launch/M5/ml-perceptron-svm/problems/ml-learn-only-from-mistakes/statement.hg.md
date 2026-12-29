Thode poore numbers se ye guess karne ke liye perceptron train karo ki beej uga (`1`) ya nahi (`-1`).

Rule mein har number ka ek weight $w$ aur ek bias $b$ hai, sab 0 se shuru. Beej $x$ ka score hai

$$s = w \cdot x + b$$

Positive score `1` guess karta hai aur negative `-1`. Guess tabhi sahi hai jab $y \cdot s > 0$, $y$ asli label. To theek 0 score **hamesha galti** hai.

Beej pehli row se aakhri tak dikhaye jaate hain. Sahi guess par kuch nahi badalta. Galti par rule turant badalta hai, agle beej se pehle:

$$w_{\text{new}} = w + y\,x, \qquad b_{\text{new}} = b + y$$

Saari rows par ek chakkar ek pass hai. Training bina galti wale pehle pass ke baad, ya `passes` passes ke baad, jo pehle aaye, khatam hoti hai.

**`learn_from_mistakes(X, y, passes)` likho.** `X` `(n, d)` shape ka integer array hai, `y` ka `(n,)`. **`w`, `b` aur ek list return karo** jisme kiye gaye har pass ki galtiyon ki ginti ho. Bina galti wala aakhri pass bhi list mein 0 ke roop mein hota hai. Inputs mat badalna.
