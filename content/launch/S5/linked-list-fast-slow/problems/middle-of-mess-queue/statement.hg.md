Mess ki queue students ki linked list hai, aur har ek ke paas token hai. **Har queue ke liye middle student ka token number print karo.**

Students `1` se `n` numbered hain (sirf labels). `h` sabse aage wala student hai, aur `next[i]` student `i` ke theek peechhe wala, ya `0` agar `i` aakhri hai.

Aage wala student place 1 par hai, uske peechhe wala place 2 par, aur aage isi tarah. Students even hon to do middle hote hain: **doosra** wala lo, jo peechhe ke paas hai.

`middleNode(nxt, head)` function likho jo middle student lautaaye. Queue par **ek hi baar** chalo, `O(1)` extra memory me: us par chalne wale do markers, uski copy nahi. Asli nodes bana sakte ho, ya arrays par hi kaam karo; array wale tareeke me index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `n = 6` me middle places 3 aur 4 hain, aur jawab place 4 hai. `n = 2` me jawab place 2 hai, aakhri student.
