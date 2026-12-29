Controller ki visit se pehle aur baad ki settings compare karo, aur har farak ki list do. **`what_changed(before, after, hidden)` likho.**

Technician ke aane ke baad greenhouse thanda hai, aur maalkin Mrs. Lakshmi poochhti hain ki kya badla. Seedha text comparison bekaar hai: controller zones har baar naye order me likhta hai.

Dono settings me hain

- `common`: setting ke naam se uski value ka dict;
- `zones`: dicts ki list. Har ek me `id` hai; baaki entries us zone ki settings hain.

Value poora number, text, `true`, `false`, `null`, ya poore numbers ki list hoti hai.

**Dicts ki list return karo**, har farak ke liye ek, `at` aur `what` ke saath:

- `added`: setting sirf `after` me hai. Value `to` me.
- `removed`: sirf `before` me hai. Value `from` me.
- `changed`: value alag hai. Dono do.

Common setting `fan` ka `at` `fan` hai, aur `id` `Z2` wale zone ki setting `heat` ka `Z2.heat`. Poora zone jo sirf ek taraf hai, **ek hi** entry hai: `at` uska `id`, `what` `added` ya `removed`, aur kuch nahi.

**Rules**

1. Zones `id` se milte hain, list me apni jagah se kabhi nahi.
2. `null` bhi ek value hai: jo setting `null` hai wo maujood hai.
3. Alag kism ki values alag hain: `1` `true` nahi, `20` `"20"` nahi.
4. List ek value hai, aur uska order matter karta hai.
5. Setting ka naam `hidden` list me ho to uski har value ki jagah `"***"` likho, `common` me bhi aur har zone me bhi.
