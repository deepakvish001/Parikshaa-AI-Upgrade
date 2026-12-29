Sabse kam daam **per kilogram** wala quote dhoondo, jab packs aur prices alag units mein hon.

Dawa dukaanon ki ek chain glucose powder khareedti hai. Suppliers ne `500 g` ka `₹62.50`, `1.5Kgs` ka `Rs 190` aur `250gm` ka `3100 paise` bataya, aur khareedne wale ne galat chuna.

**`best_quote(quotes)` likho.** Har quote ek dict hai jisme `supplier`, `pack` aur `price` hain. Bade letters se fark nahi padta, aur number aur word ya sign ke beech spaces ho sakte hain.

- **Pack:** grams ka poora number (`g`, `gm`, `gms`, `gram`, `grams`), ya kilograms ka number (`kg`, `kgs`) dot ke baad teen digits tak.
- **Price:** `₹` ya `Rs` aur phir rupees, dot ke baad do digits tak, ya ek poora number aur phir `paise`.

**Exact** daam milao. Do barabar hon to list mein jo quote pehle hai use lo.

**Ek dict return karo:** `supplier`, jo sabse sasta hai, aur `paise_per_kg`, uska daam per kilogram paise mein. Sirf ye number round karo: sabse paas ke paisa tak, aadha paisa upar.
