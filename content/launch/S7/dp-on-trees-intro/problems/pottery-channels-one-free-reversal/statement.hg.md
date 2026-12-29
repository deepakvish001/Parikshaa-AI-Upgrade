One-way edges wale tree ka aisa root chuno ki har node tak pahunchne ka kharch sabse kam ho, ek reversal free.

`n` sheds `n - 1` naaliyon se jude hain, to kisi bhi do sheds ke beech theek ek raasta hai. Shed `1` ko chhod kar har shed `i` ki naali shed `parent[i]` tak hai. Paani **sirf ek taraf** behta hai: `up[i]` `0` ho to `parent[i]` se `i` ki taraf, aur `up[i]` `1` ho to `i` se `parent[i]` ki taraf.

Ek shed me tanki lagti hai, aur uska paani **har** shed tak pahunchna chahiye. Isliye har ulti naali dobara bichhani hogi, naali `i` ka kharcha `cost[i]` rupaye. **Ek naali muft** bichhti hai: kaam wali naaliyon me sabse mehngi.

**Tanki ke liye wo shed return karo jisme sabse kam paisa dena pade.** Agar kai sheds me yahi rakam ho, to sabse chhota number lo.

Function `clayShed(n, parent, up, cost)` likho (Python aur C me: `clay_shed`) jo shed aur rakam lautaye.
