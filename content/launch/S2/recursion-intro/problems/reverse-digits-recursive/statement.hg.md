Class 6 me Bunty aur uske doston ka numbers ke liye ek secret code hai: **digits ulte kram me likho**. Aakhri digit pehle aata hai, phir usse pehle wala, aur aise hi, aur **har digit rakha jaata hai**, zero bhi. To 2026 `6202` banta hai, aur 1200 `0021` banta hai (aakhir ke do zero aage aa jaate hain, aur bane rehte hain).

Tumhe `t` numbers milte hain. **Har number `n` ke liye uske digits ulte kram me, text ki tarah, print karo.**

Isse ek recursive function se likho, bina loop ke:

- `writeReversed(n)` `n` ke digits likhta hai, aakhri digit pehle.
- Base case `n < 10` hai: ek digit bacha, to use likho aur ruko.
- Recursive case me pehle aakhri digit `n % 10` likho, phir baaki ke liye `writeReversed(n / 10)` bulao.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
