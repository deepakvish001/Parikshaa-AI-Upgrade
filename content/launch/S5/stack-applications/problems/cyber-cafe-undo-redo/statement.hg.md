Editor ka text small letters ki ek line hai, shuru me khaali. `q` keys process karo:

- `T c`: aakhir me letter `c` type karo.
- `D k`: aakhri `k` letters delete karo (kam hon to saare).
- `U`: sabse naye abhi tak undo na hue **edit** ko undo karo.
- `R`: sabse haal me undo hue aur abhi redo na hue edit ko redo karo.
- `Q p`: `p`-th letter (1 se) print karo, ya text chhota ho to `-`.

**Edit** matlab `T`, ya wo `D` jisne sach me kuch delete kiya. Undo/redo ke liye kuch na ho to `U` aur `R` kuch nahi karte. **Koi bhi naya edit redo list saaf kar deta hai.** `abc` se: `D 2` se `a`, `T x` se `ax`, `U` se `a`, `U` se `abc`, `R` se `a`.

**Har `Q` ka jawab print karo.**

`typeChar(c)`, `deleteLast(k)`, `undo()`, `redo()` aur `charAt(p)` likho (Python aur C me: `type_char`, `delete_last`, `undo`, `redo`, `char_at`). 200000 keys ho sakti hain, aur ek `D` 60000 se zyada letters delete karke baar baar undo aur redo ho sakta hai, isliye har function `O(1)` ka ho: undo ya redo saare deleted letters ko na hilaaye.
