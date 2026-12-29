Check list se tay karo ki hospital diye hue din go live kar sakta hai ya nahi, aur pehle kin checks par kaam karna hai.

Ek naya hospital Monday se tumhare software par aana chahta hai. Sheet mein lagbhag har jagah "done" likha hai, par kuch results purane hain, ek check baad mein fail hua, aur ek check ke bina kholne ki ijaazat khatam ho gayi.

**`go_live(checks, results, waivers, day)` likho.** `day` khulne ka din hai, saare dinon ki tarah `YYYY-MM-DD`.

- `checks`: dicts jinme `name`, `needs` (un checks ke naam jo pehle nipatne chahiye), `fresh_days`, aur `may_waive` (`true` ya `false`) hain.
- `results`: dicts jinme `check`, `day` aur `passed` hain, kisi bhi order mein. Ek check ke liye sirf **sabse baad ka din** ginta hai; ek hi din ke do hon to list mein neeche wala.
- `waivers`: dicts jinme `check` aur `until` hain. Waiver tab lagta hai jab `until` `day` ho ya uske baad ho **aur** check mein `may_waive` ho.

Har check ko wo pehli state do jo fit ho:

1. `waiting`: uske `needs` ka koi check na `passed` hai na `waived`.
2. `passed`: jo result ginta hai wo pass hai, aur `day` se zyada se zyada `fresh_days` din pehle ka hai.
3. `waived`: uske paas aisa waiver hai jo lagta hai.
4. `not_done`: uska koi result nahi. `failed`: jo result ginta hai wo fail hai. `too_old`: wo pass hai par `fresh_days` se zyada din pehle ka.

**`{"go": …, "states": …, "first": …}` return karo**:

- `go`: `true` jab har check `passed` ya `waived` ho.
- `states`: naam se state ka dict.
- `first`: wo checks jo `not_done`, `failed` ya `too_old` hain. Jo sabse zyada doosre checks ko **rokta** hai wo pehle; barabar ho to jo `checks` mein pehle hai. Check us doosre ko rokta hai jise uski zaroorat ho, seedhe ya beech ke checks se hokar.
