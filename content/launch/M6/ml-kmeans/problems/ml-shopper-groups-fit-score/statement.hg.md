Seedhi line (squared nahi) doori se naapo ki har shopper apne group mein agle best group ke muqable kitna fit hai.

Shopper $i$ ke liye:

- $a_i$ apne group ke **baaki** members se mean doori hai.
- $b_i$: har doosre group ke saare members se mean doori lo; $b_i$ unme sabse chhota mean.

$$s_i = \frac{b_i - a_i}{\max(a_i, b_i)}$$

Achhe fit par score 1 ke paas, aur doosra group zyada paas ho to 0 se neeche. Teen case mein $s_i = 0$: shopper group mein akela ho, $\max(a_i, b_i) = 0$, ya kul ek hi group ho.

**`fit_score(shoppers, group)` likho.** `shoppers` `(n, d)` shape ka float array hai, `group` `n` lambai ka integer array. Group numbers gaps wale koi bhi poore numbers ho sakte hain, jaise 4, 7 aur 90. **Saare $s_i$ ka mean, aur har group ke andar mean $s_i$ ka array**, **group number ke badhte kram mein return karo**.
