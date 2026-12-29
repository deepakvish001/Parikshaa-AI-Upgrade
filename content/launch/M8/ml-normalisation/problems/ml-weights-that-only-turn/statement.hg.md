Un weight vectors ki length track karo jinka loss sirf unki direction par depend karta hai, weight decay ke saath train hote hue.

$w$ normalisation layer mein jaata hai, isliye

$$E(c\, w) = E(w) \quad \text{for every number } c > 0$$

$w$ ki length 1 ho to uske gradient ki length `size` hai, har direction aur har waqt. Isse aur upar wale rule se nikaalo ki $w$ ki kisi bhi aur length par gradient ki length kya hai, aur wo $w$ se kaise khada hai.

Training weight decay ke saath plain steps leti hai:

$$w \leftarrow w - lr \cdot (\nabla E(w) + decay \cdot w)$$

Kai vectors ka `lr`, `decay` aur steps same hai; har ek ki apni pehli length aur `size` hai. Har ek ke liye nikaalo:

- `length`: `steps` steps ke baad uski length;
- `rate`: tab ka effective rate, $\frac{lr}{\text{length}^2}$;
- `settled`: wo length jise ek step nahi badalta, aur har shuruaat uski taraf jaati hai.

Aur sabke liye ek number:

- `turn`: length `settled` ho to ek step se pehle aur baad ke $w$ ke beech ka angle **degrees** mein. Har vector ke liye same hai.

**`turning_life(lengths, sizes, lr, decay, steps)` likho.** `lengths` aur `sizes` $M$ lambai ke 1-D float arrays hain. $M$ lambai ke arrays `length`, `rate`, `settled`, aur `turn` return karo. Inputs ko mat badalna. `steps` $10^{18}$ tak, aur $lr \cdot decay$ $10^{-12}$ tak chhota ho sakta hai.
