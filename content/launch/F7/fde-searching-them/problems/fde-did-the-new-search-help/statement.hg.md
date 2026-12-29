Purani aur nayi search ko nishaan lage questions ke ek chhote set par compare karo.

Tumne ek helpline ki search badli, aur uski head poochhti hain, "Kiske liye behtar?" Do operators ne asli sawaalon ke liye likha ki kaunse circulars milne hi chahiye.

**`compare(questions, before, after, k)` likho.**

- Har question mein `id`, `lang` aur `needs` hain. `needs` ek list hai, har poochhi gayi baat ke liye ek **need**. Need circular IDs ki list hai, jinme se **koi ek** kaafi hai (Hindi ya English copy). Khaali `needs` matlab circulars jawab de hi nahi sakte: sahi result hai koi result nahi.
- `before` aur `after` dicts hain, question ki ID se search ke diye circular IDs tak, sabse achha pehle. Search fail hui ho to ID **hai hi nahi**; use khaali list maano.

Need tab **met** hai jab uski kam se kam ek ID pehle `k` results mein ho.

**Ek dict return karo jisme:**

- `recall`: ek dict jisme `all` aur set ki har `lang` hai, har ek ke saath jodi `[old, new]`. Value hai 100 guna met needs, divided by in questions ki saari needs, poore percent mein, **half up round** karke: `(200 * met + total) // (2 * total)`. Jis language mein ek bhi need nahi wo chhod do; poore set mein koi need na ho to `recall` `{}` hai;
- `worse`: un questions ki IDs jinme nayi search ne purani se **kam** needs met ki, `questions` ke kram mein;
- `made_up`: jodi `[old, new]`: khaali `needs` wale kitne questions ko phir bhi ek ya zyada results mile.
