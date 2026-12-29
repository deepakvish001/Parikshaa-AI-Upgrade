**`EmailBuilder` class likho**, jo email ke hisse ek ek karke jama karti hai aur aakhir mein `Email` banati hai.

`Email` class di hui hai. Wo apne saare hisse ek saath leti hai: `Email(to, cc, subject, lines)`.

`EmailBuilder()` khaali shuru hota hai aur uske paanch methods hain:

- `to(name)` ek receiver jodta hai.
- `cc(name)` ek aisa insaan jodta hai jise copy milti hai.
- `subject(word)` subject set karta hai. Dobara call ho to aakhri word chalta hai. Kabhi call na ho to subject `no-subject` hai.
- `line(word)` body mein ek line jodta hai.
- `build()` ab tak jama hui har cheez ke saath naya `Email` return karta hai.

Niyam:

- `to`, `cc`, `subject` aur `line` wahi builder return karte hain, taaki calls jud sakein: `b.to("asha").subject("exam")`.
- Ye kisi bhi kram mein call ho sakte hain. Naam aur lines jodne ke kram mein rehte hain, aur jo do baar aaya wo do baar hi rehta hai.
- `build()` bina receiver wala email mana karta hai: Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument` aur JavaScript mein `Error` throw karta hai. Sirf `cc` receiver nahi hai.
- `build()` builder ko kabhi nahi badalta, mana karte waqt bhi nahi. Tum aur jod kar phir build kar sakte ho.

Program ek saath kai drafts par kaam karta hai. Har draft ka apna `EmailBuilder` hai.
