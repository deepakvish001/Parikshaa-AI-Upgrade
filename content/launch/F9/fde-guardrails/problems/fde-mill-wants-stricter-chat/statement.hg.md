Companies apne workers ke liye group cover khareedti hain, aur har ek ko insurance chat thodi alag chahiye. Ek cotton mill chahti hai ki salary ka har sawaal ruk jaaye. Ek software firm chahti hai ki rude words wala rule hat jaaye. Do baatein kabhi nahi honi chahiye: customer us rule ko band kar de jo kaanoon maangta hai, aur mill ki ichchha software firm mein dikhne lage. Pichhle mahine dono hui.

`base` hamare apne rules ka dict hai: naam, aur ek dict jisme

- `level`: `"off"`, `"warn"` ya `"stop"`, kamzor se sakht tak,
- `locked`: `True` agar kaanoon ye rule maangta hai,
- `words`: un words ki list jinhe wo dhoondhta hai.

Customer ke paas **layers** ki list hai, jaise pehle plan, phir company. Layer ek dict hai, `name` aur `rules` ke saath; `rules` mein rule ke naam par uski ichchhayein hain, `level`, `drop` aur `add` mein se koi bhi.

**`rules_for(base, layers)` likho.** Base se shuru karo. Layers par kram se chalo, aur layer ke andar uske rules par dict ke kram se. Har rule ke liye:

1. `base` mein wo rule na ho to use `"unknown"` wajah ke saath mana karo aur agle rule par jao.
2. `level`, agar key maujood hai: level use set karta hai. `None` ka matlab hai **base wale level par wapas**, "off" nahi. **Locked** rule **base wale** level se neeche kabhi nahi ja sakta: use `"level"` wajah ke saath mana karo aur level jaisa hai waisa rakho. (Pichhli layer se kam sakht hona theek hai.)
3. `drop`, hatane wale words ki list. Jo word hai hi nahi, use chhod do. **Locked** rule mein base ka word nahi hat sakta: use `"word"` wajah ke saath mana karo, aise har word ke liye ek baar.
4. `add`, jodne wale words ki list, drop ke baad. Jo word pehle se hai wo do baar nahi judta.

Ek pair return karo: taiyaar rules (saare base rules ka dict, har ek mein `level` aur `words`), aur mana ki hui cheezon ki list, har ek teen texts ki list (layer ka naam, rule, wajah), usi kram mein jisme wo hui.

Agle customer ke liye yahi `base` use hota hai. **Use bilkul waisa hi chhodo.**
