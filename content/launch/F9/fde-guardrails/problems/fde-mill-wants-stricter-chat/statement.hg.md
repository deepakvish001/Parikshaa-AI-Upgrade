Hamare base rules aur ek customer ki ichchhaon se uske guard rules banao.

Ek insurance chat kai companies ke liye chalti hai. Ek cotton mill chahti hai ki salary ke sawaal ruk jaayein; baaki nahi. Koi customer kaanoon ka maanga hua rule band nahi kar sakta, aur ek ki ichchha doosre ke yahan nahi dikhni chahiye.

**`rules_for(base, layers)` likho.** `base` rule ke naam se ek dict tak ka dict hai, jisme:

- `level`: `"off"`, `"warn"` ya `"stop"`, kamzor se sakht tak.
- `locked`: `True` agar kaanoon ye rule maangta hai.
- `words`: un words ki list jinhe wo dhoondhta hai.

`layers` customer ki list hai, jaise pehle plan, phir company. Layer ek dict hai, `name` aur `rules` ke saath; `rules` mein rule ke naam par uski ichchhayein hain, `level`, `drop` aur `add` mein se koi bhi.

Base se shuru karo. Layers kram se lo, aur layer ke rules dict ke kram se:

1. `base` mein rule na ho to use `"unknown"` wajah ke saath mana karo aur agle rule par jao.
2. `level`, agar key maujood hai, level set karta hai. `None` ka matlab hai **base wale level par wapas**, "off" nahi. **Locked** rule **base wale** level se neeche kabhi nahi ja sakta: use `"level"` wajah ke saath mana karo aur level jaisa hai waisa rakho. Pichhli layer se kam sakht hona theek hai.
3. `drop` hatane wale words ki list hai. Jo word hai hi nahi, use chhod do. **Locked** rule mein base ka word nahi hat sakta: use `"word"` wajah ke saath mana karo, aise har word ke liye ek baar.
4. `add` jodne wale words ki list hai, drop ke baad. Koi word do baar mat jodo.

**Ek pair return karo**: saare base rules ka dict, har ek mein `level` aur `words`, aur mana ki hui cheezon ki list, jis kram mein wo hui. Har ek teen texts ki list hai: layer ka naam, rule, wajah.

Agle customer ke liye yahi `base` use hota hai. **Use bilkul waisa hi chhodo.**
