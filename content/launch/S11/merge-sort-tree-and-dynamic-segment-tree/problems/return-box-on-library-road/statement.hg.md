University library tak ek lambi sadak jaati hai. Us par point ka matlab hai main gate se kitne metre, `0` se `10^9` tak. Is sadak par student readers rehte hain, aur ek hi point par kai reh sakte hain. Shuru me wahan koi nahi rehta.

Library ek box rakhna chahti hai jisme readers lautayi hui kitabein daalein. Events ek ek karke hote hain:

- `1 x w`: point `x` par `w` readers rehne aate hain. Agar `w` negative hai, to point `x` se `-w` readers chale jaate hain.
- `2 a b`: municipality box ko sirf point `a` se `b` ke beech (dono shaamil) rakhne deti hai. Point `p` par rakhe box ki **cost** kul paidal doori hai, yaani saare readers ke `|x - p|` ka jod. **`[a, b]` me wo point `p` batao jiski cost sabse kam ho, aur wo cost bhi.** Kai points ki cost sabse kam ho to sabse chhota point lo.

Kuch bhi pakka nahi rakha jaata: har type `2` event sirf ek sawaal hai.

Function `dropBoxes(events)` likho (Python aur C me: `drop_boxes`) jo har type `2` event ke liye (point, cost) ki pair order me lautaye.
