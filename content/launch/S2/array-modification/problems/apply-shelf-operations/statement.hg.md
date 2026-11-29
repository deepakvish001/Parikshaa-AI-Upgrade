Ramesh Nagpur me ek chhoti kirana dukaan chalata hai. Ek shelf par wo masala packets ek hi line me rakhta hai, aur har packet ka ek code number hai. Wo shelf ki jagah **left se, 1 se shuru karke** ginta hai.

Din me wo is shelf par ek ke baad ek `q` kaam karta hai. Har kaam teen me se ek hai:

- `I p x`: code `x` wala naya packet **aise rakha jaata hai ki wo packet number `p` ban jaaye**. Jagah `p` se aage ke packets ek jagah right khisak jaate hain.
- `D p`: **packet number `p` hata diya jaata hai**. Uske baad ke packets khaali jagah bharne ke liye ek jagah left khisak jaate hain.
- `R`: Ramesh poori line ghuma deta hai, yaani shelf **ulti** ho jaati hai.

**Saare kaamon ke baad shelf ke codes, left se right, print karo.**

Shelf ko **`n + q` packets ki jagah wale ek array** aur ek counter `size` me rakho: boxes `0` se `size - 1` shelf hain. Teen functions likho: `insertAt(a, size, p, x)` aur `deleteAt(a, size, p)` `a` ko in place badalte hain aur **naya size lautate hain**; `reverseShelf(a, size)` pehle `size` boxes ulta karta hai. Aas-paas ka program kaam padhta hai, tumhare functions bulata hai, aur pehle `size` boxes single spaces ke saath print karta hai.

Har kaam valid hai: `I` me `1 ≤ p ≤ size + 1`, aur `D` me `1 ≤ p ≤ size`. Shelf khaali ho sakti hai; tab ek khaali line print karo.
