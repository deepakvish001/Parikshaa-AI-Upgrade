Ek job site ne purane job posts se word vectors seekhe. Use karne se pehle team jaanna chahti hai ki kaam ke words ke do group, jaise office ka kaam aur dekhbhaal ka kaam, logon ke words ke do group, jaise mardon ke words aur auraton ke words, ki taraf jhukte hain ya nahi. Agar jhukte hain, to search purani naainsaafi dohrayegi.

`first` aur `second` kaam ke words ke do group hain, **har ek** mein $n$ vectors. `left` aur `right` logon ke words hain, $a$ aur $b$ vectors. Saare vectors mein $d$ numbers hain.

**Ek word ka jhukaav.** Left words se mean cosine, minus right words se mean cosine:

$$s(w) = \frac{1}{a} \sum_{x \in \text{left}} \cos(w, x) - \frac{1}{b} \sum_{y \in \text{right}} \cos(w, y)$$

Zeros wale vector ke saath cosine 0 hai.

**Gap.** `first` ke jhukaavon ka sum, minus `second` ke jhukaavon ka sum.

**Effect.** `first` ka mean jhukaav, minus `second` ka mean jhukaav, bhaag saare $2n$ jhukaavon ka ek saath standard deviation. Ye deviation $2n - 1$ se divide karta hai. Agar wo `0.000000001` se kam ho, to effect 0 hai.

**Chance.** Bhool jao ki kaunsa kaam ka word kis group mein hai. $2n$ words mein se $n$ ko naya first group chunne ka **har** tareeka dekho, baaki second ban jaate hain; asli grouping bhi unmein se ek hai. Chance un tareekon ka hissa hai jinka gap asli gap ke **barabar ya zyada** ho. Jo gap asli se `0.000000001` se kam neeche ho, wo barabar gina jaata hai. Barabar vectors wale words phir bhi alag words hain.

**`lean_test(first, second, left, right)` likho.** Ye gap, effect aur chance return karta hai. Inputs ko mat badalna.
