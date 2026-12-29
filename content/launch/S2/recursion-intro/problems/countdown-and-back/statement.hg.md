Tumhe `n` milta hai. Ek walk seedhiyon par step `n` se step 1 tak neeche jaati hai, phir mudkar wapas step `n` tak upar, aur har step ka number bolti hai. To step 1 **lagatar do baar** bola jaata hai: ek baar pahunchne par aur ek baar chalte waqt.

Tumhe `n` milta hai. **`n, n - 1, ..., 1` aur phir `1, 2, ..., n`, sab ek line me, single space se alag karke print karo.**

Isse ek recursive function se likho, bina loop ke:

- `downAndBack(n)` pehle `n` jodta hai, phir `n - 1` ka poora safar karta hai, phir `n` dobara jodta hai.
- Base case `n = 0` hai: koi step nahi bacha, to kuch nahi jodta.

Kam se kam ek step hamesha hota hai. Recursion zyada se zyada 5000 calls gehri jaati hai.
