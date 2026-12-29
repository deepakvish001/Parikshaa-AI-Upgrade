Line ka sabse bade score wala dependency tree nikaalo: har shabd `1` se `n` ko ek **head** milta hai (doosra shabd, ya root `0`, jo line ke baayein khada hai), aur shabd apne head par **tika** hota hai.

Heads ka chunaav tab allowed hai jab

- theek **ek** shabd root par tika ho;
- kisi bhi shabd se heads follow karte hue root tak pahunchein, yaani koi loop nahi;
- koi do links cross na karein. Har link ko line ke upar jagah `a` se jagah `b` tak arc banao, `a < b`, root ka link bhi. Arcs `(a, b)` aur `(c, d)` tab cross karte hain jab `a < c < b < d`.

`score` ki shape `(n+1, n+1)` hai aur usme whole numbers hain: `score[h, m]` batata hai ki shabd `m` head `h` par kitna achha tikta hai. Column 0 aur diagonal ka koi matlab nahi: unme kuch bhi ho, ignore karo. Tree ka total hai

$$\sum_{m=1}^{n} \text{score}_{\text{head}(m),\, m}$$

**`best_tree(score)` likho.** Allowed tree ka sabse bada total aur shabd `1` se `n` ke heads ki list return karo. Kai trees ka total sabse bada ho, to unme se koi bhi chalega. `score` ko mat badalna.

`n` 500 tak ho sakta hai, isliye spans aur cuts par Python ke teen nested loops bahut slow hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
