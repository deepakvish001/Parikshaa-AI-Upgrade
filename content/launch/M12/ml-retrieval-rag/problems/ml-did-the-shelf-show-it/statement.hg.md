Library ka helper sawaal ka jawab books ke tukde dikha kar deta hai, sabse achha pehle. Ek librarian ne har test sawaal ke liye likha hai ki kaunsi books sach mein sahi hain. Ab helper ko do marks dene hain.

Student **books** dhoondhta hai, tukde nahi. Isliye pehle tukdon ki har row ko books ki row banao: book apne pehle tukde ki jagah rakhti hai, uske baad ke tukde hata diye jaate hain, aur unke baad wali books upar aa jaati hain. Jagah 1 se shuru hoti hai.

Ek sawaal ke liye jiski kam se kam ek sahi book ho:

$$\text{found} = \frac{\text{right books among the first } k \text{ books}}{\text{all right books of the question}} \qquad \text{early} = \frac{1}{\text{place of the first right book}}$$

Pehla mark shuru ki books mein aayi sahi books ka hissa hai, aur doosra pehli sahi book ki jagah ka ulta. `early` poori row dekhta hai, sirf pehli `k` books nahi. Row mein koi sahi book na ho to ye 0 hai.

**`shelf_marks(shown, right, k)` likho.** `shown` integer array hai, shape `(q, m)`: `shown[i, j]` sawaal `i` ke tukde `j` ki book hai. Helper ne kam tukde dikhaye hon to row ke ant mein `-1` hota hai, jo koi book nahi hai. `right` boolean array hai, shape `(q, b)`: `right[i, x]` batata hai ki book `x` sawaal `i` ke liye sahi hai. `found` ka mean aur `early` ka mean return karo, sirf un sawaalon par jinki **kam se kam ek sahi book hai**. Baaki sawaal chhod diye jaate hain. Koi sawaal na bache to `0.0` aur `0.0` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
