Ek food app ne draw nikaal kar apne kuch riders ko naya map diya. Phir har rider ne ek delivery ki. **Gap** ye hai:

$$\text{gap} = \text{mean minutes with the new map} - \text{mean minutes with the old map}$$

Ho sakta hai map ne kuch na kiya ho aur draw mein bas tez riders aa gaye hon. Jaanchne ke liye har rider ke minutes wahi rakho aur sirf maps dobara random baanto. Aisa har **shuffle** ek gap deta hai jo akeli kismat bana sakti hai. Input mein $B$ shuffles pehle se nikle hue hain.

Shuffle asli draw **jitna extreme** hai jab uska gap 0 se kam se kam utna door ho jitna asli gap, kisi bhi taraf. Bilkul barabar doori bhi gini jaati hai, tab bhi jab rounding use chhupa de. Agar $B$ mein se $c$ shuffles itne extreme hain, to kismat is result ko itne hisse se samjhati hai:

$$p = \frac{1 + c}{1 + B}$$

kyunki asli draw khud bhi mumkin draws mein se ek hai.

**`lucky_draw(minutes, new_map, shuffles)` likho.** `minutes` integer array hai, shape `(n,)`; `new_map` mein 0 aur 1 hain, shape `(n,)` (1 matlab naya map); `shuffles` ka shape `(B, n)` hai, har row ek draw jisme utne hi ones hain jitne `new_map` mein. Asli gap aur $p$ return karo. Inputs ko mat badalna.
