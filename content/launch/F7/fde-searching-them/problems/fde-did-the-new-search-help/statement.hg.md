Tumne helpline ki search badli. Vendor ka demo behtar dikhta hai, par helpline ki head poochhti hain, "Kiske liye behtar?" Isliye do sabse achhe operators ne asli sawaal liye aur likha ki kaunse circulars milne hi chahiye. Ab tum purani aur nayi search ko is chhote set par chalate ho.

Har question mein `id`, `lang` aur `needs` hain. Ek question ko kai baatein chahiye ho sakti hain: rakam *aur* form. Isliye `needs` ek list hai, aur har **need** circular IDs ki list hai, jinme se **koi ek** kaafi hai (Hindi copy ya English copy). Need tab **met** hai jab uski kam se kam ek ID pehle `k` results mein ho. Khaali `needs` matlab circulars is sawaal ka jawab de hi nahi sakte: sahi result hai koi result nahi.

`before` aur `after` dicts hain, question ki ID se search ke diye circular IDs ki list tak, sabse achha pehle. Jab search kisi question par fail hui, uski ID wahan **hai hi nahi**; use khaali list maano.

**`compare(questions, before, after, k)` likho.** Ek dict return karo jisme:

- `recall`: ek dict jisme `all` aur set ki har `lang` hai, har ek ke saath jodi `[old, new]`. Value hai 100 guna met needs, divided by in questions ki saari needs, poore percent mein, **half up round** karke. Jis language mein ek bhi need nahi wo chhod do; poore set mein koi need na ho to `recall` `{}` hai;
- `worse`: un questions ki IDs jinme nayi search ne purani se **kam** needs met ki, `questions` ke kram mein;
- `made_up`: jodi `[old, new]`: khaali `needs` wale kitne questions ko phir bhi ek ya zyada results mile.

Poore numbers mein half up hai `(200 * met + total) // (2 * total)`. Function ke aas paas ka program cases padhta hai aur tumhara dict print karta hai.
