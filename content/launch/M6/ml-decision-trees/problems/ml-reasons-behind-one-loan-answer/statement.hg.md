Loan desk ko har insaan ko batana hai ki use ye risk number **kyun** mila. "Aapse nau sawaal pooche gaye" se kisi ka kaam nahi banta. Chhoti list se banta hai: "aapki income 20 se upar aur zyada se zyada 35 hai, aapki age 30 se upar hai".

Sawaal ek tree banate hain jo paanch arrays mein rakha hai. Node 0 sabse upar hai. Sawaal poochne wala node `i` column `feature[i]` dekhta hai: row `left[i]` par jaati hai jab `x[feature[i]] <= threshold[i]`, aur `right[i]` par jab wo bada ho. Leaf ka `left[i] = right[i] = -1` hota hai (uska `feature` `-1` aur `threshold` 0 hai) aur uska jawab `value[i]` hai. Sawaal poochne wale node ka value 0 hai.

Logon ne saalon mein tree ko haath se badla hai, isliye ek hi raaste par wahi column kai baar poocha ja sakta hai, aur baad ka sawaal pehle wale se **kam** bata sakta hai.

Ek insaan `x` ke liye sirf wahi sawaal dekho jo usse sach mein pooche gaye. Har column `j` ke liye sabse tang range nikalo jo ye sawaal milkar saabit karte hain:

$$\text{low}_j < x_j \le \text{high}_j$$

Agar koi sawaal neeche ka sira nahi deta, to `low[j]` `-1000000` hai. Agar koi sawaal upar ka sira nahi deta, to `high[j]` `1000000` hai.

**`reasons(x, feature, threshold, left, right, value)` likho.** `x` length `d` ka 1-D float array hai. `answer, low, high` return karo: leaf ka number aur length `d` ke do arrays. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
