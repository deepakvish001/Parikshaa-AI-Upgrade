Order slips ki linked list me token numbers upar se neeche **kabhi ghat-te nahi**. Kuch token ek se zyada baar hain. **Har list ke liye har token ki sirf pehli slip rakho, phir kitni slips hatayi aur bache tokens upar se neeche print karo.**

Slips `1` se `n` numbered hain; ye sirf labels hain. `h` sabse upar wali slip hai, aur `next[i]` slip `i` ke theek neeche wali, ya `0` agar `i` aakhri hai.

`removeDuplicates(tok, nxt, head)` function likho (Python aur C me: `remove_duplicates`) jo extra slips ko **sirf links badal kar** nikale, `O(1)` extra memory me, aur kitni nikaali wo lautaaye. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Upar wali slip hamesha rehti hai. Sirf uske neeche ke links badalte hain.
