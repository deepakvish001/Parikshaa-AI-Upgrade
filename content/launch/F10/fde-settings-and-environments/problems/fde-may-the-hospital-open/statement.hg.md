Chain ka naya hospital Dindigul mein Monday se tumhare software par aana chahta hai. Check list Ms. Reshma ke paas hai: database jawab deta hai, backup wapas padha ja sakta hai, night staff sign in kar sakta hai, vagairah. Unki sheet mein lagbhag har jagah "done" likha hai. Par ek check teen hafte pehle paas hua tha aur kal fail hua, ek aise database par test hua tha jo ab badal chuka hai, aur ek ke bina kholne ki ijaazat Friday ko khatam ho gayi.

**`go_live(checks, results, waivers, day)` likho.** `day` khulne ka din hai, saare dinon ki tarah `YYYY-MM-DD`.

- `checks`: dicts jinme `name`, `needs` (un checks ke naam jo is check se pehle nipatne chahiye, tabhi iska koi matlab hai), `fresh_days`, aur `may_waive` (`true` ya `false`) hain.
- `results`: dicts jinme `check`, `day` aur `passed` hain, kisi bhi order mein. Ek check ke liye sirf **sabse baad ka din** ginta hai; ek hi din ke do hon to list mein neeche wala.
- `waivers`: dicts jinme `check` aur `until` hain. Waiver tab lagta hai jab `until` `day` ho ya uske baad ho **aur** check mein `may_waive` ho.

Har check ko ek state do. Jo pehle fit ho wahi lo:

1. `waiting`: uske `needs` ka koi check na `passed` hai na `waived`.
2. `passed`: jo result ginta hai wo pass hai, aur `day` se zyada se zyada `fresh_days` din pehle ka hai.
3. `waived`: uske paas aisa waiver hai jo lagta hai.
4. `not_done`: uska koi result nahi. `failed`: jo result ginta hai wo fail hai. `too_old`: wo pass hai par `fresh_days` se zyada din pehle ka.

`{"go": …, "states": …, "first": …}` return karo. `go` `true` hai jab har check `passed` ya `waived` ho. `states` naam se state ka dict hai. `first` un checks ki list hai jin par abhi kaam karna hai, yaani jo `not_done`, `failed` ya `too_old` hain: pehle wo jo sabse zyada doosre checks ko **rokta** hai, aur ginti barabar ho to jo `checks` mein pehle hai. Ek check doosre ko rokta hai jab doosre ko uski zaroorat ho, seedhe ya beech ke checks se hokar.
