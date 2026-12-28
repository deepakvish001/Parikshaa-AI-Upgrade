Ek clinic apne `n` patients mein se har ek ki `d` readings likhti hai: temperature, pulse, kitna paani piya, wagairah. Doctor ko ek grid chahiye jo readings ke har pair ke liye bataye ki wo **saath** badhti aur ghatti hain ya nahi.

Maano $x_{ka}$ patient $k$ ki reading $a$ hai, aur $m_a$ saare patients par reading $a$ ka mean. Grid mein `d` rows aur `d` columns hain:

$$C_{ab} = \frac{1}{n - f} \sum_{k=1}^{n} (x_{ka} - m_a)(x_{kb} - m_b)$$

Positive $C_{ab}$ kehta hai ki readings $a$ aur $b$ zyadatar saath mein oonchi aur saath mein neechi hoti hain. Diagonal par $C_{aa}$ reading $a$ ka variance hai. Number $f$ ko NumPy mein `ddof` kehte hain: ye `0` ya `1` hai, aur har case batata hai kaunsa.

**`spread_grid(X, ddof)` likho.** `X` 2-D float array hai, ek row ek patient aur ek column ek reading. `d` by `d` array $C$ return karo. Agar $n - f$ `0` ho (ek patient aur `ddof` 1), to zeros ki grid return karo. Input ko mat badalna.

Kuch machines har reading mein ek bada fixed number jod deti hain, isliye ek column ki values million ke paas ho sakti hain jabki unmein farq thoda sa hi ho. Grid unke liye bhi sahi rehni chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
