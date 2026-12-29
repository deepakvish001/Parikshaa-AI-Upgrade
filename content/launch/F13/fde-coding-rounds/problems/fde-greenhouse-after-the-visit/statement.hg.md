Hosur ke paas gulaab ugaane wali Mrs. Lakshmi ke greenhouse mein ek controller hai jo garmi aur paani sambhaalta hai. Monday ko technician aaya. Thursday ko gulaab thande hain, aur wo poochhti hain: "Usne kya badla?" Tumhare paas visit se pehle aur baad ki settings hain. Seedha text comparison poora laal hai, kyunki controller apne zones har baar naye order mein likhta hai.

**`what_changed(before, after, hidden)` likho.** Dono settings aisi dikhti hain:

- `common`: setting ke naam se uski value ka dict;
- `zones`: dicts ki list. Har ek mein `id` hai, aur baaki saari entries us zone ki settings hain.

Value poora number, text, `true`, `false`, `null`, ya poore numbers ki list hoti hai.

**Farakon ki list return karo**, har ek ek dict jisme `at` aur `what` hain:

- Jo setting sirf `after` mein hai wo `added` hai, value `to` mein. Jo sirf `before` mein hai wo `removed` hai, value `from` mein. Jiski value badli wo `changed` hai, dono ke saath. Common setting `fan` ke liye `at` `fan` hai, aur `id` `Z2` wale zone ki setting `heat` ke liye `Z2.heat`.
- Poora zone jo sirf ek taraf hai, **ek hi** entry hai: `at` uska `id`, `what` `added` ya `removed`, aur kuch nahi.

Zones `id` se milte hain, list mein apni jagah se kabhi nahi. `null` bhi baaki jaisi ek value hai: jo setting `null` hai wo maujood hai. Alag kism ki values alag hain: `1` `true` nahi hai, aur `20` `"20"` nahi. List ek value hai, aur uska order matter karta hai.

Report technician ki firm ko jaati hai. Jis setting ka naam `hidden` list mein hai, uski har value ki jagah `"***"` likho, `common` mein bhi aur har zone mein bhi.
