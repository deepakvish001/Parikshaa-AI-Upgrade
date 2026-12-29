Seekhe hue word vectors me test karo ki kaam ke shabdon ke do groups, logon ke shabdon ke do groups (jaise mardon aur auraton wale shabd) ki taraf jhukte hain ya nahi.

`first` aur `second` kaam ke shabdon ke do groups hain, **har ek** me $n$ vectors. `left` aur `right` logon wale shabd hain, $a$ aur $b$ vectors. Har vector me $d$ numbers hain.

**Ek shabd ka jhukaav.** left shabdon se mean cosine, minus right shabdon se mean cosine:

$$s(w) = \frac{1}{a} \sum_{x \in \text{left}} \cos(w, x) - \frac{1}{b} \sum_{y \in \text{right}} \cos(w, y)$$

Zero vector ke saath cosine 0 hai.

**Gap.** `first` ke jhukaavon ka sum, minus `second` ke jhukaavon ka sum.

**Effect.** `first` ka mean jhukaav, minus `second` ka mean jhukaav, bhaag saare $2n$ jhukaavon ka standard deviation. Ye deviation $2n - 1$ se bhaag deta hai. Wo `0.000000001` se neeche ho to effect 0 hai.

**Chance.** Bhool jao ki kaunsa kaam ka shabd kis group me hai. $2n$ me se $n$ ko naya first group chunne ka **har** tareeka dekho, baaki second; asli grouping unme se ek hai. Chance un tareekon ka hissa hai jinka gap asli gap se **kam nahi** hai. Asli se `0.000000001` se kam neeche wala gap uske barabar mana jaata hai. Barabar vectors wale shabd phir bhi alag shabd hain.

**`lean_test(first, second, left, right)` likho.** Ye gap, effect aur chance return karta hai. Inputs ko mat badalna.
