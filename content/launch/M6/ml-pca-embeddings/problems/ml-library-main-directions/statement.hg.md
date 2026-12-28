Ek shehar ki library ginti hai ki saal mein har reader ne har shelf se kitni kitaabein lee. `loans` mein $n$ readers mein se har ek ki ek row aur $d$ shelves mein se har ek ka ek column hai. Shelves bahut hain to table ko koi dekh kar samajh nahi sakta, isliye librarian ko wo kuch **directions** chahiye jinke saath readers sabse zyada alag hain.

Direction $d$ numbers ki list $w$ hai jiski length 1 hai. Maano $c_i$ row $i$ hai, average row ghatane ke baad. $w$ ke saath variance ye hai:

$$\text{var}(w) = \frac{1}{n - 1} \sum_{i=1}^{n} (c_i \cdot w)^2$$

Pehli direction ka variance sabse bada hota hai. Doosri ka variance un directions mein sabse bada hota hai jo pehli se right angle par hain, aur aise hi aage.

Agar $w$ aisi direction hai to $-w$ bhi hai. **Sign rule:** har direction mein sabse badi absolute value wali entry positive honi chahiye. Jin absolute values ka farq `1e-9` se kam ho, wo barabar maani jaati hain, aur barabar walon mein **pehli** entry faisla karti hai.

**`main_directions(loans, k)` likho.** `loans` whole numbers ka 2-D array hai (dtype `int64`). Do arrays return karo: pehli `k` directions ke variances, sabse bada pehle, shape $(k,)$; aur directions **rows** ki tarah, shape $(k, d)$.

Har test mein pehle `k` variances ek doosre se aur agle wale se saaf alag hain (kam se kam sabse bade ka 1 percent), isliye sirf sign ke liye rule chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
