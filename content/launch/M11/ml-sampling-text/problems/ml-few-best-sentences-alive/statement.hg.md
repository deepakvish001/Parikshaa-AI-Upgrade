Ek word game mein computer ek ek word jod kar sentence banata hai. Words 0 se `V - 1` tak ke numbers hain. Word `0` **end word** hai: wo sentence ko khatam karta hai.

`table` ka shape `(V, V)` hai. `table[a, b]` word `a` ke theek baad word `b` ka log-chance hai. End word ke baad kuch nahi aata, isliye row `0` ka kaam alag hai: usme **pehle** word ke log-chances hain. Sentence ka total uske words ke log-chances ka jod hai, end word samet.

Har sentence try karna namumkin hai, isliye sirf kuch zinda rehte hain. Shuru mein ek khaali sentence zinda hai. Ek step aise chalta hai.

1. Har zinda sentence har word se badhaya jaata hai, end word se bhi. Ye sab candidates hain.
2. Sabse bade total wale `width` candidates rehte hain (kam hon to sab). Unka rank ghatte total se hai. Total barabar ho to wo pehle jo behtar rank wale zinda sentence se aaya ho; ek hi zinda sentence se aaye hon to chhota word pehle.
3. Jo rehne wala candidate word `0` par khatam hota hai wo **finished** hai. Usne is step mein `width` ki ek jagah le li aur ab wo aage nahi badhta. Baaki, isi kram mein, agle step ke zinda sentences hain.

Zyada se zyada `longest` steps hote hain. Aakhri step ke baad jo sentences zinda hain, wo jaise hain waise hi finished maane jaate hain. Agar pehle hi koi sentence zinda na rahe to steps ruk jaate hain.

$L$ words ke finished sentence ka score, jisme end word bhi gina jaata hai agar wo hai, ye hai:

$$\text{score} = \frac{\text{total}}{L^{\alpha}}$$

**`best_sentence(table, width, longest, alpha)` likho.** Sabse bade score wale finished sentence ke words ki list aur wo score return karo. Jin scores ka farq `0.000000001` se kam ho wo barabar hain: tab kam words wala sentence jeetta hai, aur words bhi barabar hon to wo jiska apne aakhri step mein rank behtar ho. `table` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
