Ek beej ki dukaan har beej ke liye kuch whole numbers likhti hai, jaise paani aur garmi, aur ye bhi ki wo ugaa (`1`) ya nahi (`-1`). Use ek simple rule chahiye jo in numbers se andaza lagaye.

Rule har number ke liye ek weight rakhta hai, $w$, aur ek bias $b$. Sab 0 se shuru hote hain. Beej $x$ ka score hai

$$s = w \cdot x + b$$

Positive score ka andaza `1` hai aur negative score ka `-1`. Andaza tabhi sahi hai jab $y \cdot s > 0$ ho, jahan $y$ sachcha label hai. Isliye theek 0 score **hamesha galti** hai.

Beej ek ek karke dikhaye jaate hain, pehli row se aakhri tak. Sahi andaze ke baad kuch nahi badalta. Galti ke baad rule turant badalta hai, agla beej dikhane se pehle:

$$w_{\text{new}} = w + y\,x, \qquad b_{\text{new}} = b + y$$

Saari rows par ek baar chalna ek pass hai. Training pehle aise pass ke baad rukti hai jisme koi galti na ho, ya `passes` passes ke baad, jo bhi pehle aaye.

**`learn_from_mistakes(X, y, passes)` likho.** `X` integer array hai, shape `(n, d)`, aur `y` ka shape `(n,)` hai. `w`, `b` aur ek list return karo jisme har kiye gaye pass ki galtiyon ki ginti ho. Bina galti wala aakhri pass bhi list mein 0 ban kar aata hai. Inputs ko mat badalna.
