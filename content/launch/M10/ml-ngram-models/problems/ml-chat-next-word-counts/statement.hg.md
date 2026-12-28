Phone ka keyboard Hinglish chat ka agla shabd batana chahta hai. Pehle use purane messages mein ginna hai ki kis shabd ke theek baad kaunsa shabd aaya.

Har shabd `0` se `V - 1` tak ki ek id hai. **Har** message mein do nishaan jodte hain: pehle start mark `<s>` (id `V`) aur ant mein end mark `</s>` (id `V + 1`). To message `4 2` ko `<s> 4 2 </s>` padhte hain aur usse teen pairs milte hain: `(<s>, 4)`, `(4, 2)`, `(2, </s>)`. Khaali message bhi ek pair deta hai, `(<s>, </s>)`. Koi pair do messages ko nahi jodta.

Maan lo $C_{ab}$ un pairs ki ginti hai jinmein $a$ ke theek baad $b$ aata hai. $a$ ke baad $b$ ka share hai

$$P_{ab} = \frac{C_{ab}}{\sum_{j} C_{aj}}$$

jahan $j$ saari `V + 2` ids par chalta hai. Agar $a$ ke baad kabhi kuch nahi aaya, to uski shares wali poori row `0` hai.

**`next_word_table(words, lengths, V)` likho.** `words` 1-D int array hai jismein saare messages ke shabd ek ke baad ek hain, aur `lengths` 1-D int array hai jismein har message ke shabdon ki ginti hai. `(V + 2, V + 2)` shape ke do arrays return karo: counts $C$ aur shares $P$. Row pehle aane wali id hai, column baad wali.

Function ke aas paas ka program cases padhta hai aur poochhe gaye cells print karta hai.
