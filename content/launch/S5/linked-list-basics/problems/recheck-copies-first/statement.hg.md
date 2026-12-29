Answer copies ki pile ek linked list hai. Copy `i` ke `marks[i]` marks hain, 100 me se. **Har pile me `x` se kam marks wali har copy ko unke purane order me upar le aao, aur naye order me copy numbers print karo.** Baaki copies unke neeche rehti hain, wo bhi purane order me.

Copies `1` se `n` numbered hain, ye sirf labels hain. `h` sabse upar wali copy hai, aur `next[i]` copy `i` ke theek neeche wali, ya `0` agar `i` aakhri hai.

`partitionCopies(marks, nxt, head, x)` function likho (Python aur C me: `partition_copies`) jo nayi pile **sirf `next` links badal kar** banaye, `O(1)` extra memory me (kuch variables, ya array ke ek do spare slots), aur nayi top copy lautaaye. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Theek `x` marks wali copy `x` se **kam nahi** hai. Upar wali copy badal sakti hai.
