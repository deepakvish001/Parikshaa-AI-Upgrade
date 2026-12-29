Tumhe `t` numbers milte hain. **Har number `n` ke digits ulte order me text ki tarah print karo.** **Har digit rehta hai**, zeros bhi. To 2026 ka `6202` aur 1200 ka `0021` hota hai.

Isse ek recursive function se likho, bina loop ke:

- `writeReversed(n)` `n` ke digits likhta hai, aakhri digit pehle.
- Base case `n < 10` hai: ek digit bacha, to use likho aur ruko.
- Recursive case me pehle aakhri digit `n % 10` likho, phir baaki ke liye `writeReversed(n / 10)` bulao.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
