Kumharon ki ek gali me `n` sheds `n - 1` dhalaan wali naaliyon se jude hain, to kisi bhi do sheds ke beech theek ek raasta hai. Shed `1` ko chhod kar har shed `i` ki naali shed `parent[i]` tak hai. Naali me mitti wala paani **sirf ek taraf** behta hai: `up[i]` `0` ho to `parent[i]` se `i` ki taraf, aur `up[i]` `1` ho to `i` se `parent[i]` ki taraf.

Kumhar gholne wali tanki ke liye ek shed chunenge. Tanki ka paani **har** shed tak pahunchna chahiye. Isliye har ulti taraf wali naali dobara bichhani hogi, aur naali `i` bichhane ka kharcha `cost[i]` rupaye hai. Ek helper **ek naali muft** bichhata hai, aur kumhar use kaam wali naaliyon me sabse mehngi dete hain.

**Tanki ke liye wo shed batao jisme sabse kam paisa dena pade.** Agar kai sheds me yahi rakam ho, to sabse chhota number lo.

Function `clayShed(n, parent, up, cost)` likho (Python aur C me: `clay_shed`) jo shed aur rakam lautaye.
