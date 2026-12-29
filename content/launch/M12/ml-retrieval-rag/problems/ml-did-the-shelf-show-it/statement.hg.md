Ek search system kitabon ke pieces return karta hai, best pehle. Use score karo: kitab ke hisaab se mean recall at `k` aur mean reciprocal rank nikaalo.

**`shelf_marks(shown, right, k)` likho.**

- `shown`: integer array, shape `(q, m)`. `shown[i, j]` question `i` ke piece `j` ki kitab hai. Kam pieces wali row `-1` par khatam hoti hai, jo koi kitab nahi.
- `right`: boolean array, shape `(q, b)`. `right[i, x]` batata hai ki question `i` ke liye kitab `x` sahi hai.

Pehle pieces ki har row ko **kitabon** ki row banao: kitab apne pehle piece ki jagah rakhti hai, uske baad wale pieces hata do, aur unke peeche wali kitabein aage khisak jaati hain. Jagah 1 se shuru hoti hai.

Jis question ki kam se kam ek sahi kitab hai:

$$\text{found} = \frac{\text{right books among the first } k \text{ books}}{\text{all right books of the question}} \qquad \text{early} = \frac{1}{\text{place of the first right book}}$$

`early` poori row dekhta hai, sirf pehli `k` kitabein nahi. Row mein koi sahi kitab na ho to wo 0 hai.

**`found` ka mean aur `early` ka mean return karo**, un questions par jinki **kam se kam ek sahi kitab hai**. Baaki questions chhod do. Ek bhi na bache to `0.0` aur `0.0` return karo. Inputs ko mat badalna.
