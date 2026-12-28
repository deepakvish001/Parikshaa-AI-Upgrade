Fruit mandi ke purane Ramdin peti dekh kar bolte hain "dukaan" (`1`) ya "juice" (`0`). Unki notebook mein har peti ke `d` numbers hain, par columns ke naam mit gaye hain. Kuch columns sauven hisson mein chalte hain, kuch hazaaron mein.

Unke helpers koshish kar chuke hain. Kisi bhi ek column ka chart unke jawab ke saamne lagbhag kuch nahi dikhata, aur saare columns par seedhi-line wala rule sikka uchhaalne se bas thoda behtar hai. Ramdin kehte hain: "Main numbers hi dekhta hoon, aur poore din ek hi rule chalata hoon." Kabhi kabhi galti se wo ulta shabd bol dete hain.

**`sort_crates(train, label, fresh)` likho.** `train` ek `(n, d)` float array hai, `label` mein `n` values 0 ya 1 hain, aur `fresh` un petiyon ka `(m, d)` array hai jo unhone nahi dekhi. `m` whole numbers return karo, 0 ya 1: har nayi peti ke liye jo shabd tum sochte ho.

Har case ek nayi notebook hai: alag columns, alag units, alag rule. Saare numbers 0 se upar hain, aur koi column har peti ke liye ek hi number bhi dikha sakta hai. Tumhara score poori input file ki saari nayi petiyon par ek saath nikalta hai:

$$\text{accuracy} = \frac{\text{fresh crates with the right word}}{\text{all fresh crates}}$$

**Bar: accuracy kam se kam `0.85`.** Ramdin ki apni galtiyan bhi ginti mein hain, isliye zyadatar files par koi 1 tak nahi pahunchta. Koi bhi tareeka chalega, aur tumhara output dikhaye gaye output jaisa hona zaroori nahi.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
