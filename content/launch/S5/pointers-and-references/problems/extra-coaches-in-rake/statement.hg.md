`1` se `n` numbered `n` coaches ki rake linked list hai. `h` engine ke theek peechhe wala coach hai, aur `next[i]` coach `i` ke peechhe wala, ya `0` agar `i` aakhri hai. Tumhe `q` orders milte hain; `k`-th order coach `n + k` jodta hai. Har order ek number `x` hai:

- `x ≥ 1` ho to naya coach **coach `x` ke theek peechhe** jodo;
- `x = 0` ho to use **engine ke theek peechhe**, abhi ke pehle coach ke aage jodo.

Coach `x` hamesha rake me pehle se hota hai: shuru wala ya pehle joda gaya extra.

**Saare `q` orders ke baad engine se aakhir tak coach numbers print karo.**

`insertAfter(nxt, head, x, c)` function likho (Python aur C me: `insert_after`) jo coach `c` ko order `x` ke hisaab se jode aur badlaav ke baad pehla coach lautaaye. Asli nodes bana sakte ho, ya links `nxt` me hi rakho, jahan index pointer ka aur `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Dono links sahi order me badlo: pehle naya coach `x` ke peechhe wale coach ko pakde, phir `x` naye coach ko point kare. Ulta karoge to baaki rake kho jaayegi.
