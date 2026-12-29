Har nayi fruit peti ke liye predict karo ki purana judge "dukaan" (`1`) bolega ya "juice" (`0`).

**`sort_crates(train, label, fresh)` likho.** `train` `(n, d)` float array, `label` mein `n` values 0 ya 1, `fresh` `(m, d)`. `m` whole numbers, 0 ya 1, return karo.

Data ke baare mein: columns ke naam pata nahi; kuch sauven hisson mein, kuch hazaaron mein. Koi akela column kuch khaas nahi batata, aur saare columns par seedhi line wala rule sikke se mushkil se behtar hai. Ramdin kehte hain: "Main numbers hi use karta hoon, aur din bhar ek hi rule." Kabhi-kabhi galat word bol dete hain. Saare numbers 0 se upar hain, aur koi column har peti par same bhi ho sakta hai. Har case nayi notebook hai: alag columns, units aur rule.

$$\text{accuracy} = \frac{\text{fresh crates with the right word}}{\text{all fresh crates}}$$

**Bar: accuracy kam se kam `0.85`**, input file ki saari fresh petiyon par. Unki galtiyan bhi ginti hain, isliye zyadatar files par koi 1 nahi pahunchta. Koi bhi method chalega; output match hona zaroori nahi.
