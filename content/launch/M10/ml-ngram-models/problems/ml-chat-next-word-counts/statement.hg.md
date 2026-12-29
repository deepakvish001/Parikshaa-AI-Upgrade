Saare messages me gino ki kis shabd ke theek baad kaunsa shabd aaya, aur counts ko shares me badlo.

- Har shabd `0` se `V - 1` tak ki ek id hai.
- **Har** message ke pehle start mark `<s>` (id `V`) aur baad me end mark `</s>` (id `V + 1`) lagta hai.
- To message `4 2` ko `<s> 4 2 </s>` padhte hain aur teen pairs milte hain: `(<s>, 4)`, `(4, 2)`, `(2, </s>)`.
- Khaali message bhi ek pair deta hai, `(<s>, </s>)`. Koi pair do messages ko nahi jodta.

$C_{ab}$ un pairs ki ginti hai jinme $a$ ke theek baad $b$ aata hai. $a$ ke baad $b$ ka share hai

$$P_{ab} = \frac{C_{ab}}{\sum_{j} C_{aj}}$$

jahan $j$ saari `V + 2` ids par chalta hai. Agar $a$ ke baad kabhi kuch nahi aaya, to uske shares ki poori row `0` hai.

**`next_word_table(words, lengths, V)` likho.** `words` 1-D int array hai jisme saare messages ke shabd ek ke baad ek hain. `lengths` 1-D int array hai jisme har message ke shabdon ki ginti hai. `(V + 2, V + 2)` shape ke do arrays return karo: counts $C$ aur shares $P$. Row pehle wali id hai, column baad wali.

Function ke aas paas ka program cases padhta hai aur maange gaye cells print karta hai.
