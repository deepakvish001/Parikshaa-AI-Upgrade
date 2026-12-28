Ek weight vector $w$ ek levelling layer ko jaata hai, jo uski lambai ko divide karke hata deti hai. Isliye loss $E$ sirf $w$ ki **direction** dekhta hai:

$$E(c\, w) = E(w) \quad \text{har number } c > 0 \text{ ke liye}$$

Jab $w$ ki lambai 1 ho, uske gradient ki lambai `size` hoti hai, har direction par aur har samay. Is ek baat aur upar ke rule se tum nikaal sakte ho ki $w$ ki kisi aur lambai par gradient kitna lamba hai, aur wo $w$ ke saamne kaise khada hai.

Training weight decay ke saath seedhe steps leti hai:

$$w \leftarrow w - lr \cdot (\nabla E(w) + decay \cdot w)$$

Kai weight vectors saath saath train hote hain, wahi `lr`, `decay` aur steps ki ginti ke saath. Har ek ki apni pehli lambai aur apna `size` hai. Har vector ke liye nikalo:

- `length`: `steps` steps ke baad uski lambai;
- `rate`: us samay uska effective rate, $\frac{lr}{\text{length}^2}$. Ye wo seedha rate hai jo lambai 1 wale vector ko utna hi ghumata;
- `settled`: wo ek lambai jise ek step nahi badalta. Har shuruaat ant mein iski taraf jaati hai.

Aur sab ke liye ek number nikalo:

- `turn`: ek step se pehle aur baad ke $w$ ke beech ka angle, **degrees** mein, jab uski lambai `settled` ho. Ye har vector ke liye ek hi nikalta hai.

**`turning_life(lengths, sizes, lr, decay, steps)` likho.** `lengths` aur `sizes` lambai $M$ ke 1-D float arrays hain. Arrays `length`, `rate` aur `settled` return karo, har ek lambai $M$ ka, aur number `turn`. Inputs ko mat badalna.

`steps` $10^{18}$ tak bada ho sakta hai, aur $lr \cdot decay$ $10^{-12}$ tak chhota. Function ke aas paas ka program cases padhta hai aur result print karta hai.
