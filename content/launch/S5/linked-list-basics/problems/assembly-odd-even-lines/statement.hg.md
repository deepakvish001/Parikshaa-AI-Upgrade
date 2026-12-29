`n` students ki line ek linked list hai. **Har line ke liye places 1, 3, 5, … wale students ko aage lao, unke baad places 2, 4, 6, … wale, aur naye order me roll numbers print karo.** Har group ke andar purana order rehta hai.

Students `1` se `n` numbered hain; ye numbers sirf labels hain. `h` sabse aage wala student hai, aur `next[i]` student `i` ke theek peechhe wala, ya `0` agar `i` aakhri hai. Har student ka ek roll number hai.

Yaani aage wala student place 1 par hai, uske peechhe wala place 2 par.

`regroup(nxt, head)` function likho jo nayi line **sirf `next` links badal kar** banaye, `O(1)` extra memory me (kuch variables, ya array ke ek do spare slots), aur sabse aage wala student lautaaye. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** "Odd" matlab line me odd **place**, odd student number ya roll number nahi. Student 6 place 1 par ho sakta hai.
