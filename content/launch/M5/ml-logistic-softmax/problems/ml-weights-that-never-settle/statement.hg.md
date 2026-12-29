**Bilkul theek** tay karo ki bina base wali logistic regression ka ek best weight vector hai, kai hain, ya koi nahi, aur uske loss ka floor nikaalo.

Har match mein do poore numbers hain, home team ke mehmaanon se kitne **zyada** practice days aur kitne **zyada** kilos (dono negative ho sakte hain), aur home jeeta to 1, haara to 0. Weights $w = (w_1, w_2)$ aur numbers $x = (x_1, x_2)$ ke saath home jeet ka chance $\frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2)}}$ hai. Loss jo sach mein hua uske chance ke $-\log$ ka jod hai (natural logarithm):

$$L(w) = \sum_{\text{won}} \log(1 + e^{-(w \cdot x)}) + \sum_{\text{lost}} \log(1 + e^{w \cdot x})$$

Word ye hai:

- `one`: theek ek $w$ ka loss sabse chhota hai.
- `many`: ek se zyada $w$ sabse chhote loss tak pahunchte hain.
- `never`: koi $w$ sabse chhote loss tak nahi pahunchta. Har $w$ se behtar koi aur hai.

**Floor** wo sabse bada number hai jiske neeche $L(w)$ kabhi nahi jaata. `one` aur `many` mein ye sabse chhota loss hi hai; `never` mein loss jitna chaho paas aata hai par pahunchta nahi.

**`settle(D, won)` likho.** `D` `(n, 2)` shape ka integer array hai, `won` ka shape `(n,)` 0 aur 1 ke saath. **Word aur floor return karo.** Inputs mat badalna.

Starter mein function `lowest_loss(U)` hai. `U` ek ya do columns wala **float** array hai, har match ki ek row $u$. Ye rows par $\log(1 + e^{-(u \cdot w)})$ ke jod ki sabse chhoti value deta hai. Ye **sirf** tab sahi hai jab in rows aur columns ke liye theek ek best $w$ ho; warna galat number ya error de sakta hai. Kuch tests mein ek number mein ek unit ka farak word badal deta hai.
