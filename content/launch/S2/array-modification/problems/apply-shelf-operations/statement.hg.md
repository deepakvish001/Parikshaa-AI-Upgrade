Ek shelf par packet codes ek line me hain, jagah **left se, 1 se** gini jaati hain. Is par `q` operations karo aur **codes left se right print karo**.

- `I p x`: code `x` wala naya packet **aise rakho ki wo packet number `p` bane**. Jagah `p` se aage ke packets ek jagah right khiskte hain.
- `D p`: **packet number `p` hata do**. Uske baad wale ek jagah left khiskte hain.
- `R`: poori line **ulti** ho jaati hai.

Shelf ko **`n + q` packets ki jagah wale ek array** aur counter `size` me rakho: boxes `0` se `size - 1` shelf hain. Teen functions likho: `insertAt(a, size, p, x)` aur `deleteAt(a, size, p)` `a` ko in place badalte hain aur **naya size return karte hain**; `reverseShelf(a, size)` pehle `size` boxes ulta karta hai. Aas-paas ka program operations padhta hai, tumhare functions call karta hai, aur pehle `size` boxes single spaces ke saath print karta hai.

Har operation valid hai: `I` me `1 ≤ p ≤ size + 1`, aur `D` me `1 ≤ p ≤ size`. Shelf khaali ho jaaye to khaali line print karo.
