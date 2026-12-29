Agle shabd ki log-chances ki table par beam search se shabd dar shabd best sentence banao.

Words 0 se `V - 1` tak ke numbers hain. Word `0` **end word** hai: ye sentence khatam karta hai. `table` ki shape `(V, V)` hai. `table[a, b]` word `a` ke theek baad word `b` ki log-chance hai. End word ke baad kuch nahi aata, isliye row `0` me **pehle** word ki log-chances hain. Sentence ka total uske words ki log-chances ka sum hai, end word samet.

Shuru me ek khaali sentence zinda hai. Ek step aise chalta hai.

1. Har zinda sentence ko har word se badhaya jaata hai, end word se bhi. Ye sab candidates hain.
2. Sabse bade totals wale `width` candidates bachte hain (kam hon to sab). Unhe girte total se rank karte hain. Total barabar ho to behtar rank wale zinda sentence se aaya pehle; same zinda sentence se ho to chhota word pehle.
3. Word `0` par khatam hone wala bacha candidate **finished** hai. Usne is step ki `width` jagahon me se ek le li aur dobara nahi badhta. Baaki, usi order me, agle step ke zinda sentences hain.

Zyada se zyada `longest` steps hain. Aakhri ke baad jo sentences zinda hain wo jaise hain waise finished gine jaate hain. Pehle koi zinda na rahe to steps ruk jaate hain.

$L$ words wale finished sentence (end word ho to shamil) ko score milta hai

$$\text{score} = \frac{\text{total}}{L^{\alpha}}$$

**`best_sentence(table, width, longest, alpha)` likho.** Sabse bade score wale finished sentence ke words ki list aur wo score return karo. `0.000000001` se kam farak wale scores barabar hain: tab kam words wala jeetta hai, aur same words par wo jiska aakhri step me rank behtar hai. `table` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
